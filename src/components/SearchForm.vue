<template>
  <form @submit.prevent="onSubmit">
    <fieldset
      class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mb-8"
    >
      <legend class="fieldset-legend">Поиск</legend>

      <label class="label">Цена товара</label>
      <input
        v-model="filters.priceFrom"
        type="number"
        class="input"
        placeholder="от"
      />

      <input
        v-model="filters.priceTo"
        type="number"
        class="input"
        placeholder="до"
      />

      <label class="label">Название товара</label>
      <input
        v-model="filters.productName"
        type="text"
        class="input"
        placeholder="Название товара"
      />

      <div class="flex gap-2 mt-4">
        <button class="btn btn-neutral flex-1" type="submit">Найти</button>
        <button class="btn btn-outline" type="button" @click="clearFilters">
          Сбросить
        </button>
      </div>
    </fieldset>
  </form>
</template>

<script setup>
const filters = defineModel("filters");

const emit = defineEmits(["submit", "reset"]);

const onSubmit = () => {
  emit("submit");
};

const clearFilters = () => {
  emit("reset");
};
</script>
