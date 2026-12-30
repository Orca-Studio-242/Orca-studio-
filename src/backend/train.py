#!/usr/bin/env python3
"""Unsloth QLoRA Training Script.

Trains a model using QLoRA and exports to GGUF format.
Requires Unsloth and a GPU environment.
UNTESTED - for integration purposes only.
"""

import os
import json
import sys
import torch
from unsloth import FastLanguageModel
from datasets import load_dataset, Dataset
from transformers import TrainingArguments, DataCollatorForCausalLM

# ============================================================================
# Configuration
# ============================================================================

MODEL_NAME = "unsloth/Llama-3.2-3B"
DATASET_PATH = "data/training_data.jsonl"
OUTPUT_DIR = "./trained_model"
QLORA_CONFIG = {
    "lora_alpha": 16,
    "lora_dropout": 0.1,
    "lora_r": 64,
    "bias": "none",
    "task_type": "CAUSAL_LM",
}

# ============================================================================
# Dataset Loading
# ============================================================================

def load_custom_dataset(path: str) -> object:
    """Load dataset from JSONL file, errors if file missing."""
    import os
    if not os.path.exists(path):
        raise FileNotFoundError(
            f"Dataset not found at {path}. "
            "Create a JSONL file with 'text' and 'response' columns, "
            "or place it at the specified path."
        )
    data = []
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    obj = json.loads(line)
                    if "text" in obj and "response" in obj:
                        data.append({"text": obj["text"], "response": obj["response"]})
        if not data:
            raise ValueError("No valid text/response pairs found in dataset.")
        from datasets import load_dataset as _load
        return load_dataset("json", data=data)
    except Exception as e:
        print(f"Error loading dataset: {e}")
        raise

# ============================================================================
# Model Loading
# ============================================================================

def load_model():
    from unsloth import FastLanguageModel
    model, tokenizer = FastLanguageModel.from_pretrained(
        MODEL_NAME,
        max_seq_length=2048,
        dtype="float32",
        load_in_4bit=False,
        fast_inference=True,
    )
    return model, tokenizer

# ============================================================================
# Training Function
# ============================================================================

def train_model(model, tokenizer, dataset, OUTPUT_DIR=OUTPUT_DIR):
    try:
        from transformers import TrainingArguments, Trainer, DataCollatorForCausalLM
        model = FastLanguageModel.get_peft_model(
            model,
            lora_alpha=16,
            lora_r=64,
            lora_dropout=0.1,
            bias="none",
            task_type="CAUSAL_LM",
        )
        def format_example(example):
            return {"prompt": [example.get("text", "")], "completion": [example.get("response", "")]}
        dataset = dataset.map(format_example, batched=False)
        from transformers import TrainingArguments, Trainer, DataCollatorForCausalLM
        training_args = TrainingArguments(
            output_dir=OUTPUT_DIR,
            per_device_train_batch_size=2,
            gradient_accumulation_steps=4,
            warmup_steps=2,
            max_steps=10,
            learning_rate=2e-4,
            fp16=False,
            logging_steps=1,
            save_steps=5,
            load_best_model_at_end=False,
        )
        data_collator = DataCollatorForCausalLM(tokenizer=tokenizer)
        trainer = Trainer(
            model=model,
            args=training_args,
            train_dataset=dataset,
            data_collator=data_collator,
        )
        trainer.train()
        model.save_pretrained(OUTPUT_DIR)
        tokenizer.save_pretrained(OUTPUT_DIR)
        print(f"Training complete. Model saved to {OUTPUT_DIR}")
        return True
    except Exception as e:
        print(f"Training failed: {e}")
        import traceback
        traceback.print_exc()
        return False

# ============================================================================
# GGUF Export
# ============================================================================

def export_gguf(model, tokenizer, OUTPUT_DIR=OUTPUT_DIR):
    try:
        from unsloth import FastLanguageModel
        FastLanguageModel.save_pretrained_gguf(
            model,
            tokenizer,
            OUTPUT_DIR,
            quant="Q4_K_M",
        )
        print(f"GGUF export complete. saved to {OUTPUT_DIR}")
        return True
    except Exception as e:
        print(f"GGUF export failed: {e}")
        import traceback
        traceback.print_exc()
        return False

# ============================================================================
# Main
# ============================================================================

def main():
    import torch
    model, tokenizer = load_model()
    if model is None or tokenizer is None:
        print("Failed to load model. Exiting.")
        return
    try:
        dataset = load_custom_dataset(DATASET_PATH)
    except FileNotFoundError as e:
        print(f"ERROR: {e}")
        print("Create data/training_data.jsonl with 'text' and 'response' columns.")
        return
    success = train_model(model, tokenizer, OUTPUT_DIR)
    if success:
        export_gguf(model, tokenizer)
    print("Training script complete.")

if __name__ == "__main__":
    main()
PY
echo "train.py written"
