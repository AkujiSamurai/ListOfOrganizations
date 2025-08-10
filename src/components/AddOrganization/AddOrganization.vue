<script setup>
import styles from './AddOrganization.module.css'
import { useOrganizationsStore } from '@/stores/organizations'
import { useRouter } from 'vue-router'
import { reactive, ref } from 'vue'

const store = useOrganizationsStore()
const router = useRouter()

const form = reactive({
  name: '',
  short_name: '',
  description: '',
})

const errors = reactive({
  name: '',
  short_name: '',
  description: '',
})

const validate = () => {
  let valid = true
  errors.name = ''
  errors.short_name = ''
  errors.description = ''

  if (!form.name) {
    errors.name = 'Поле обязательно'
    valid = false
  }
  if (!form.short_name) {
    errors.short_name = 'Поле обязательно'
    valid = false
  }
  if (!form.description) {
    errors.description = 'Поле обязательно'
    valid = false
  }

  return valid
}

const submitForm = async () => {
  if (!validate()) return

  await store.addOrganization(form)
  router.push('/')
}

const goBack = () => {
  router.push('/')
}
</script>

<template>
  <div :class="styles.addForm">
    <p>Место проведения детально</p>

    <form @submit.prevent="submitForm">
      <div>
        <div>Полное наименование:</div>
        <textarea v-model.trim="form.name" type="text" :class="styles.textarea"></textarea>
        <div v-if="errors.name" :class="styles.error">{{ errors.name }}</div>
      </div>
      <div>
        <div>Краткое наименование:</div>
        <textarea v-model.trim="form.short_name" type="text" :class="styles.textarea"></textarea>
        <div v-if="errors.short_name" :class="styles.error">{{ errors.short_name }}</div>
      </div>
      <div>
        <div>Описание:</div>
        <textarea v-model.trim="form.description" type="text" :class="styles.textarea"></textarea>
        <div v-if="errors.description" :class="styles.error">{{ errors.description }}</div>
      </div>
      <div :class="styles.navigation">
        <button type="button" @click="goBack" :class="styles.backButton">Назад</button>
        <button type="submit" :class="styles.submitButton">Сохранить</button>
      </div>
    </form>
  </div>
</template>
