<template>
  <form @submit="onSubmit">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="space-y-4">
        <h2 class="text-xl font-semibold mb-4">Личная информация</h2>

        <fieldset class="fieldset">
          <legend class="fieldset-legend">Имя</legend>
          <input
            v-model="first_name"
            v-bind="first_nameAttrs"
            type="text"
            class="input w-full"
            placeholder="Имя"
          />
          <p v-if="errors.first_name" class="label text-error">
            {{ errors.first_name }}
          </p>
        </fieldset>

        <fieldset class="fieldset">
          <legend class="fieldset-legend">Фамилия</legend>
          <input
            v-model="last_name"
            v-bind="last_nameAttrs"
            type="text"
            class="input w-full"
            placeholder="Фамилия"
          />
          <p v-if="errors.last_name" class="label text-error">
            {{ errors.last_name }}
          </p>
        </fieldset>

        <fieldset class="fieldset">
          <legend class="fieldset-legend">Адрес</legend>
          <input
            v-model="address"
            v-bind="addressAttrs"
            type="text"
            class="input w-full"
            placeholder="Адрес"
          />
          <p v-if="errors.address" class="label text-error">
            {{ errors.address }}
          </p>
        </fieldset>

        <fieldset class="fieldset">
          <legend class="fieldset-legend">Email</legend>
          <input
            v-model="email"
            v-bind="emailAttrs"
            type="text"
            class="input w-full"
            placeholder="Email"
          />
          <p v-if="errors.email" class="label text-error">
            {{ errors.email }}
          </p>
        </fieldset>
      </div>

      <div class="space-y-4">
        <h2 class="text-xl font-semibold mb-4">Данные банковской карты</h2>

        <fieldset class="fieldset">
          <legend class="fieldset-legend">Номер карты</legend>
          <input
            v-model="card_number"
            v-bind="card_numberAttrs"
            v-mask="'#### #### #### ####'"
            type="text"
            class="input w-full"
            placeholder="1234 5678 9012 3456"
            maxlength="19"
          />
          <p v-if="errors.card_number" class="label text-error">
            {{ errors.card_number }}
          </p>
        </fieldset>

        <fieldset class="fieldset">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <legend class="fieldset-legend">Срок действия</legend>
              <input
                v-model="card_expiration_date"
                v-bind="card_expiration_dateAttrs"
                v-mask="'##/##'"
                type="text"
                class="input w-full"
                placeholder="MM/YY"
                maxlength="5"
              />
            </div>
            <div>
              <legend class="fieldset-legend">CVC</legend>
              <input
                v-model="card_cvv"
                v-bind="card_cvvAttrs"
                v-mask="'###'"
                type="text"
                class="input w-full"
                placeholder="123"
                maxlength="3"
              />
            </div>
          </div>
          <p v-if="errors.card_expiration_date" class="label text-error">
            {{ errors.card_expiration_date }}
          </p>
          <p v-if="errors.card_cvv" class="label text-error">
            {{ errors.card_cvv }}
          </p>
        </fieldset>

        <fieldset class="fieldset">
          <legend class="fieldset-legend">Имя держателя карты</legend>
          <input
            v-model="card_holder_name"
            v-bind="card_holder_nameAttrs"
            type="text"
            class="input w-full"
            placeholder="IVAN IVANOV"
          />
          <p v-if="errors.card_holder_name" class="label text-error">
            {{ errors.card_holder_name }}
          </p>
        </fieldset>
      </div>
    </div>

    <!-- Согласие и кнопка - на всю ширину -->
    <div class="mt-6 space-y-4">
      <fieldset class="fieldset">
        <label class="label flex items-center">
          <input
            v-model="acceptTerms"
            v-bind="acceptTermsAttrs"
            type="checkbox"
            checked="checked"
            class="checkbox"
          />
          Согласен с правилами обработки заказа
        </label>
        <p v-if="errors.acceptTerms" class="label text-error">
          {{ errors.acceptTerms }}
        </p>
      </fieldset>

      <button class="btn btn-primary w-full" :disabled="!meta.valid">
        Оформить заказ
      </button>
    </div>
  </form>
</template>

<script setup>
import { useForm } from "vee-validate";
import * as yup from "yup";
import { mask } from "vue-the-mask";

// Регистрируем директиву маски
const vMask = mask;

const emit = defineEmits(["submit", "error"]);

const schema = yup.object({
  first_name: yup.string().min(2).required("Имя обязательно"),
  last_name: yup.string().min(2).required("Фамилия обязательна"),
  address: yup.string().min(2).required("Адрес обязателен"),
  email: yup.string().email("Email некорректен").required("Email обязателен"),
  card_number: yup
    .string()
    .matches(
      /^\d{4}\s\d{4}\s\d{4}\s\d{4}$/,
      "Номер карты должен содержать 16 цифр"
    )
    .required("Номер карты обязателен"),
  card_expiration_date: yup
    .string()
    .matches(
      /^\d{2}\/\d{2}$/,
      "Срок действия карты должен быть в формате MM/YY"
    )
    .required("Срок действия карты обязателен"),
  card_cvv: yup
    .string()
    .min(3, "CVV должен содержать 3 цифры")
    .max(3, "CVV должен содержать 3 цифры")
    .required("CVV обязателен"),
  card_holder_name: yup
    .string()
    .matches(
      /^[A-Z\s]+$/,
      "Имя держателя карты должно содержать английские заглавные буквы"
    )
    .required("Имя держателя карты обязано"),
  acceptTerms: yup
    .boolean()
    .oneOf([true], "Вы должны согласиться с правилами обработки заказа"),
});

const { errors, defineField, handleSubmit, meta } = useForm({
  validationSchema: schema,
});

const [first_name, first_nameAttrs] = defineField("first_name");
const [last_name, last_nameAttrs] = defineField("last_name");
const [address, addressAttrs] = defineField("address");
const [email, emailAttrs] = defineField("email", {
  validateOnModelUpdate: false,
});
const [card_number, card_numberAttrs] = defineField("card_number");
const [card_expiration_date, card_expiration_dateAttrs] = defineField(
  "card_expiration_date"
);
const [card_cvv, card_cvvAttrs] = defineField("card_cvv");
const [card_holder_name, card_holder_nameAttrs] =
  defineField("card_holder_name");

const [acceptTerms, acceptTermsAttrs] = defineField("acceptTerms");

const onSubmit = handleSubmit((values, { resetForm }) => {
  emit("submit", values);

  // resetForm();
});
</script>
