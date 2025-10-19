<template>
  <div class="card bg-base-100 w-full shadow-sm">
    <figure>
      <img :src="product.image" :alt="product.title" class="h-64" />
    </figure>

    <div class="card-body">
      <span class="badge badge-soft badge-xs badge-info">
        {{ product.category }}</span
      >

      <h2 class="card-title">
        {{ product.title }}
      </h2>
      <p>{{ product.description }}</p>

      <div class="card-actions justify-between">
        <span class="text-xl">{{ product.price }}&nbsp;&#8381;</span>
        <button class="btn btn-primary">Купить</button>
      </div>

      <div class="flex">
        <span class="me-2 badge badge-xs badge-warning"
          >Рейтинг: {{ product.rating.rate }}</span
        >
        <span class="badge badge-xs badge-warning"
          >Продано: {{ product.rating.count }}</span
        >
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(["product"]);
</script>

<style></style>
