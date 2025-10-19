<template>
  <div class="px-4">
    <HeaderCategory
      v-model:search-query="searchCategory"
      @select-category="handleSetCategory"
      @clear-search-category="handleClearSearchCategory"
      :selectedCategory="selectedCategory"
    ></HeaderCategory>

    <div class="flex">
      <div class="w-1/5">
        <SearchForm
          v-model:filters="tempFilters"
          @submit="handleFilterSubmit"
          @reset="handleResetFilters"
        ></SearchForm>

        <div class="flex justify-center mb-4">
          <button class="btn btn-soft" @click="showCheckoutForm = true">
            Оформить заказ
          </button>
        </div>
      </div>

      <div class="w-4/5">
        <!-- Popup notification -->
        <div v-if="notification.show" class="toast toast-top toast-end">
          <div
            class="alert"
            :class="
              [notification.type === 'success']
                ? 'alert-success'
                : 'alert-error'
            "
          >
            <span>{{ notification.message }}</span>
            <button
              @click="hideNotification"
              class="btn btn-sm btn-circle btn-ghost"
            >
              ✕
            </button>
          </div>
        </div>
        <!-- End popup notification -->

        <div
          v-if="!noSearchResults"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <Product
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
          />
        </div>
        <div v-else class="text-center py-8">
          <p class="text-lg text-gray-500">Товары не найдены</p>
        </div>
      </div>
    </div>

    <!-- Модальное окно для CheckoutForm -->
    <div v-if="showCheckoutForm">
      <ModalWindow @close="showCheckoutForm = false">
        <template #title>Оформление заказа</template>
        <template #content>
          <CheckoutForm @submit="handleOrderSubmit" @error="handleOrderError" />
        </template>
      </ModalWindow>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from "vue";
import { api_products, api_checkout } from "@/services";

import HeaderCategory from "@/components/HeaderCategory.vue";
import SearchForm from "@/components/SearchForm.vue";
import Product from "@components/Product.vue";
import CheckoutForm from "@/components/CheckoutForm.vue";
import ModalWindow from "@/components/ModalWindow.vue";

const ALL_CATEGORY = "all";
const products = ref([]);
const selectedCategory = ref(ALL_CATEGORY);
const searchCategory = ref("");

const showCheckoutForm = ref(false);

const tempFilters = reactive({
  priceFrom: null,
  priceTo: null,
  productName: "",
});

const activeFilters = reactive({
  priceFrom: null,
  priceTo: null,
  productName: "",
});

const notification = reactive({
  show: false,
  type: "success",
  message: "",
});

const showNotification = (type, message) => {
  notification.type = type;
  notification.message = message;
  notification.show = true;

  setTimeout(() => {
    hideNotification();
  }, 5000);
};

const hideNotification = () => {
  notification.show = false;
};

const checkoutOrder = async (orderData) => {
  try {
    const response = await api_checkout.post("/sample-request", orderData);
    showNotification("success", "Заказ успешно оформлен! Спасибо за покупку.");
    return response.data;
  } catch (error) {
    console.error("Error checkout order:", error);
    showNotification(
      "error",
      "Ошибка при оформлении заказа. Попробуйте еще раз."
    );
  }
};

const fetchProducts = async () => {
  try {
    const response = await api_products.get("/products");
    products.value = response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
  }
};

onMounted(() => {
  fetchProducts();
});

const clearSearchCategory = () => {
  searchCategory.value = "";
};

const resetFormFilters = () => {
  tempFilters.priceFrom = null;
  tempFilters.priceTo = null;
  tempFilters.productName = "";

  activeFilters.priceFrom = null;
  activeFilters.priceTo = null;
  activeFilters.productName = "";
};

// Фильтрация по категории и поиску
const filteredByCategory = computed(() => {
  let filtered = products.value;

  if (selectedCategory.value !== ALL_CATEGORY) {
    filtered = filtered.filter(
      (product) => product.category === selectedCategory.value
    );
  }

  if (searchCategory.value && searchCategory.value.trim() !== "") {
    filtered = filtered.filter((product) =>
      product.title
        .toLowerCase()
        .includes(searchCategory.value.toLowerCase().trim())
    );
  }

  return filtered;
});

// TODO: Не работает фильтрация по searchCategory, если поля формы поиска не пустые
const filteredProducts = computed(() => {
  const hasFormFilters =
    activeFilters.priceFrom !== null ||
    activeFilters.priceTo !== null ||
    (activeFilters.productName && activeFilters.productName.trim() !== "");

  const hasCategoryFilter = selectedCategory.value !== ALL_CATEGORY;
  const hasSearchQuery =
    searchCategory.value && searchCategory.value.trim() !== "";

  if (hasFormFilters) {
    const filtered = products.value.filter((product) => {
      const passMin =
        activeFilters.priceFrom === null ||
        activeFilters.priceFrom === undefined ||
        activeFilters.priceFrom === "" ||
        product.price >= Number(activeFilters.priceFrom);

      const passMax =
        activeFilters.priceTo === null ||
        activeFilters.priceTo === undefined ||
        activeFilters.priceTo === "" ||
        product.price <= Number(activeFilters.priceTo);

      const passName =
        !activeFilters.productName ||
        !activeFilters.productName.trim() ||
        product.title
          .toLowerCase()
          .includes(activeFilters.productName.toLowerCase().trim());

      return passMin && passMax && passName;
    });

    return filtered;
  }

  if (hasCategoryFilter || hasSearchQuery) {
    const filtered = filteredByCategory.value;
    return filtered;
  }

  return products.value;
});

const noSearchResults = computed(() => filteredProducts.value.length === 0);

// handlers events from components

const handleOrderSubmit = (orderData) => {
  checkoutOrder(orderData);
  showCheckoutForm.value = false;
};

const handleOrderError = (error) => {
  console.error("Ошибка при оформлении заказа:", error);
  showNotification(
    "error",
    "Ошибка валидации формы. Проверьте заполненные данные."
  );
};

const handleFilterSubmit = () => {
  activeFilters.priceFrom = tempFilters.priceFrom || null;
  activeFilters.priceTo = tempFilters.priceTo || null;
  activeFilters.productName = tempFilters.productName || "";

  selectedCategory.value = ALL_CATEGORY;
  clearSearchCategory();
};

const handleResetFilters = () => {
  resetFormFilters();
  selectedCategory.value = ALL_CATEGORY;
};

const handleSetCategory = (category) => {
  resetFormFilters();
  clearSearchCategory();
  selectedCategory.value = category;
};

const handleClearSearchCategory = () => {
  clearSearchCategory();
  selectedCategory.value = ALL_CATEGORY;
};

// TODO: Если заполнено searchCategory, то происходит сброс фильтров формы поиска
// watch(searchCategory, resetFormFilters);
</script>
