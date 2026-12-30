"""Train Gemma 3 270M with LoRA and export GGUF. Needs an NVIDIA GPU.

Usage: python train.py data.jsonl --out quanta_model
"""
import argparse
import os
import sys


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("data", help="JSONL file with 'instruction' and 'response'")
    parser.add_argument("--out", default="quanta_model")
    args = parser.parse_args()
    if not os.path.isfile(args.data):
        sys.exit(f"Dataset not found: {args.data}")

    # Unsloth must be imported before trl
    from unsloth import FastModel
    from unsloth.chat_templates import get_chat_template
    from datasets import load_dataset
    from trl import SFTTrainer, SFTConfig

    model, tokenizer = FastModel.from_pretrained(
        model_name="unsloth/gemma-3-270m-it",
        max_seq_length=2048,
        load_in_4bit=False,
    )
    model = FastModel.get_peft_model(
        model, r=16, lora_alpha=16, lora_dropout=0, bias="none",
        target_modules=["q_proj", "k_proj", "v_proj", "o_proj",
                        "gate_proj", "up_proj", "down_proj"],
        use_gradient_checkpointing="unsloth", random_state=3407,
    )
    tokenizer = get_chat_template(tokenizer, chat_template="gemma3")

    def to_text(row):
        chat = [{"role": "user", "content": row["instruction"]},
                {"role": "assistant", "content": row["response"]}]
        text = tokenizer.apply_chat_template(chat, tokenize=False)
        return {"text": text.removeprefix("<bos>")}

    dataset = load_dataset("json", data_files=args.data, split="train").map(to_text)
    print(len(dataset), "examples", flush=True)

    trainer = SFTTrainer(
        model=model, tokenizer=tokenizer, train_dataset=dataset,
        args=SFTConfig(
            dataset_text_field="text", per_device_train_batch_size=4,
            max_steps=100, learning_rate=5e-5, logging_steps=5,
            optim="adamw_8bit", output_dir="outputs", report_to="none",
        ),
    )
    print(trainer.train(), flush=True)

    model.save_pretrained_gguf(args.out, tokenizer, quantization_method="Q8_0")
    print("Export finished", flush=True)


if __name__ == "__main__":
    main()
