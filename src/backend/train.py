#!/usr/bin/env python3
"""
Unsloth QLoRA Training Script

Trains a model using QLoRA and exports to GGUF format.
WARNING: This requires Unslath and a GPU environment.
UNTESTED - for integration purposes only.
"""

import os
import json
import torch
from unsloth import FastLanguageModel
from datasets import load_dataset, Dataset
from transformers import TrainingArguments, TextStreamer
import jsonlines

# ============================================================================
# Configuration
# ============================================================================

MODEL_NAME = "unsloth/Llama-3.2-3B-GGUF:Q4_K_M"
DATASET_PATH = "data/training_data.jsonl"  # Path to JSONL dataset
OUTPUT_DIR = "./trained_model"
GGUF_EXPORT = True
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

def load_dataset(path: str) -> object:
    """Load training dataset from JSONL file."""
    try:
        dataset = load_dataset("json", data_files=path, split="train")
        return dataset
    except Exception as e:
        print(f"Error loading dataset: {e}")
        return None

# ============================================================================
# Model Loading
# ============================================================================

def load_model(model_name: str = MODEL_NAME) -> object:
    """Load model with Unslath optimization."""
    try:
        model, tokenizer = FastLanguageModel.from_pretrained(
            model_name=model_name,
            max_seq_length=2048,
            dtype="q4_k_m",
            load_in_4bit=True,
            fast_inference=True,
        )
        return model, tokenizer
    except Exception as e:
        print(f"Error loading model: {e}")
        return None, None

# ============================================================================
# Training Function
# ============================================================================

def train_model(
    model,
    tokenizer,
    dataset: object,
    output_dir: str = OUTPUT_DIR,
    **kwargs,
):
    """Train model using QLoRA."""
    try:
        # Prepare model for QLoRA
        model = FastLanguageModel.get_peft_model(
            model,
            **QLORA_CONFIG,
        )
        
        # Format dataset for causal LM
        def format_example(example):
            return {
                "prompt": example.get("text", ""),
                "completion": example.get("response", ""),
            }
        
        dataset = dataset.map(format_example, batched=False)
        
        from transformers import TrainingArguments, Trainer, DataCollatorForCausalLM
        
        training_args = TrainingArguments(
            output_dir=OUTPUT_DIR,
            per_device_train_batch_size=4,
            gradient_accumulation_steps=4,
            warmup_steps=5,
            max_steps=50,
            learning_rate=2e-4,
            fp16=torch.cuda.is_available(),
            logging_steps=1,
            save_steps=10,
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
        
        # Save model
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

def export_gguf(model, tokenizer, output_dir: str = OUTPUT_DIR) -> object:
    """Export model to GGUF format."""
    try:
        from unsloth import FastLanguageModel
        FastLanguageModel.export_gguf(
            model,
            tokenizer,
            output_dir=OUTPUT_DIR,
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
    print("=" * 50)
    print("Unsloth QLoRA Training Script")
    print("=" * 50)
    
    # Load model and tokenizer
    model, tokenizer = load_model()
    if model is None or tokenizer is None:
        print("Failed to load model. Exiting.")
        return
    
    # Load dataset
    dataset = load_dataset(DATASET_PATH)
    if dataset is None:
        print("Failed to load dataset. Using synthetic data.")
        # Create synthetic data for demonstration
        data = []
        for i in range(10):
            data.append({
                "text": f"Hello, how are you? Example {i}",
                "response": f"Hello! I'm doing well, thank you for asking example {i}."
            })
        from datasets import Dataset
        dataset = Dataset.from_dict({"train": data})
    
    # Train model
    success = train_model(model, tokenizer, dataset)
    
    if success:
        # Export to GGUF
        export_gguf(model, tokenizer)
    
    print("=" * 50)
    print("Training script complete.")
    print("=" * 50)

if __name__ == "__main__":
    main()

# ============================================================================
# Google Colab Notebook
# ============================================================================

"""
# Google Colab Notebook for QLoRA Training

Run this cell first to install dependencies:
!pip install unsloth transformers datasets peft accelerate --quiet

Load the model and tokenizer:
from unsloth import FastLanguageModel
model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="unsloth/Llama-3.2-3B-GGUF:Q4_K_M",
    max_seq_length=2048,
    dtype="q4_k_m",
    load_in_4bit=True,
    fast_inference=True,
)

Load a small dataset:
from datasets import load_dataset
dataset = load_dataset("json", data_files="data/training_data.jsonl", split="train")

Format the dataset:
def format_example(example):
    return {"prompt": example.get("text", ""), "completion": example.get("response", "")}
dataset = dataset.map(format_example, batched=False)

Configure QLoRA:
from unsloth import FastLanguageModel
model = FastLanguageModel.get_peft_model(
    model,
    r=64,
    lora_alpha=16,
    lora_dropout=0.1,
    bias="none",
    task_type="CAUSAL_LM",
)

Configure training:
from transformers import TrainingArguments, DataCollatorForCausalLM
from transformers import Trainer

training_args = TrainingArguments(
    output_dir="./qlora_output",
    per_device_train_batch_size=4,
    gradient_accumulation_steps=4,
    warmup_steps=5,
    max_steps=50,
    learning_rate=2e-4,
    fp16=torch.cuda.is_available(),
)

data_collator = DataCollatorForCausalLM(tokenizer=tokenizer)
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=dataset,
    data_collator=data_collator,
)

Train the model:
trainer.train()

Save the model:
model.save_pretrained("./qlora_output")
tokenizer.save_pretrained("./qlora_output")

Export to GGUF:
from unsloth import FastLanguageModel
FastLanguageModel.export_gguf(
    model,
    tokenizer,
    output_dir="./qlora_output",
    quant="Q4_K_M",
)
"""

# ============================================================================
# End of training backend
# ============================================================================
PY
echo "train.py written"
