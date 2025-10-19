<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
  >
    <div
      class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
    >
      <div class="flex justify-between items-center mb-4">
        <h1 class="text-xl font-bold">
          <slot name="title"></slot>
        </h1>
        <button class="btn btn-sm btn-circle btn-ghost" @click="handleClose">
          ✕
        </button>
      </div>

      <slot name="content"></slot>

      <div class="flex justify-end mt-8">
        <button class="btn btn-soft" @click="handleClose">Закрыть</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(["close"]);

const handleClose = () => {
  emit("close");
};
</script>
