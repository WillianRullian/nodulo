"""Lightweight training package for NÓDULO."""

from ml_nodulo.affinity import (
    BackendType,
    CoreAffinityConfig,
    CorePartition,
    DeviceInfo,
    PipelineProfiler,
    ProfileReport,
    WorkerAffinityInitializer,
    apply_trainer_affinity,
    build_isolated_dataloader,
    partition_cpu_cores,
    resolve_device,
)
from ml_nodulo.core_isolation import (
    AdapterModule,
    BackboneIsolator,
    CoreIsolationConfig,
    HydraLoRALinear,
    LightweightTransformerBackbone,
    LightweightTransformerBlock,
    LoRALinear,
    ParameterSummary,
    build_peft_lora_config,
)

__all__ = [
    "AdapterModule",
    "BackboneIsolator",
    "BackendType",
    "CoreAffinityConfig",
    "CoreIsolationConfig",
    "CorePartition",
    "DeviceInfo",
    "HydraLoRALinear",
    "LightweightTransformerBackbone",
    "LightweightTransformerBlock",
    "LoRALinear",
    "ParameterSummary",
    "PipelineProfiler",
    "ProfileReport",
    "WorkerAffinityInitializer",
    "apply_trainer_affinity",
    "build_isolated_dataloader",
    "build_peft_lora_config",
    "partition_cpu_cores",
    "resolve_device",
]
