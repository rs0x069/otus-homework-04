<template>
  <div class="navbar bg-base-100 shadow-sm mb-8">
    <div class="flex-1">
      <a
        @click="setCategory('all')"
        class="btn btn-ghost text-lg"
        :class="[selectedCategory === 'all' ? 'bg-base-300' : null]"
        >Все товары
      </a>
      <a
        @click="setCategory('electronics')"
        class="btn btn-ghost text-lg"
        :class="[selectedCategory === 'electronics' ? 'bg-base-300' : null]"
        >electronics
      </a>
      <a
        @click="setCategory('jewelery')"
        class="btn btn-ghost text-lg"
        :class="[selectedCategory === 'jewelery' ? 'bg-base-300' : null]"
        >jewelery
      </a>
      <a
        @click="setCategory('men\'s clothing')"
        class="btn btn-ghost text-lg"
        :class="[selectedCategory === 'men\'s clothing' ? 'bg-base-300' : null]"
        >men's clothing
      </a>
      <a
        @click="setCategory('women\'s clothing')"
        class="btn btn-ghost text-lg"
        :class="[
          selectedCategory === 'women\'s clothing' ? 'bg-base-300' : null,
        ]"
        >women's clothing
      </a>
    </div>
    <div class="flex gap-2">
      <input
        type="text"
        placeholder="Поиск товара в категории"
        class="input input-bordered w-24 md:w-auto"
        v-model="searchQuery"
      />
      <button class="btn" @click="clearSearchCategory()">X</button>
    </div>
  </div>
</template>

<script setup>
defineProps(["selectedCategory"]);
const searchQuery = defineModel("searchQuery");

const emit = defineEmits(["select-category", "clear-search-category"]);

const setCategory = (category) => {
  emit("select-category", category);
};

const clearSearchCategory = () => {
  emit("clear-search-category");
};
</script>
