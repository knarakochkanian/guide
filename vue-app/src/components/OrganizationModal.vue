<template>
  <div v-if="show" class="modal" @click="$emit('close')">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h2>{{ isEditing ? 'Редактировать организацию' : 'Добавить организацию' }}</h2>
      </div>
      
      <div class="form-group">
        <label>Название</label>
        <input v-model="formData.name" type="text" />
      </div>
      
      <div class="form-group">
        <label>ФИО директора</label>
        <input v-model="formData.directorName" type="text" />
      </div>
      
      <div class="form-group">
        <label>Номер телефона</label>
        <input v-model="formData.phoneNumber" type="text" />
      </div>
      
      <div class="address-group">
        <div class="form-group">
          <label>Город</label>
          <input v-model="formData.city" type="text" />
        </div>
        <div class="form-group">
          <label>Улица</label>
          <input v-model="formData.street" type="text" />
        </div>
        <div class="form-group">
          <label>Дом</label>
          <input v-model="formData.house" type="text" />
        </div>
      </div>
      
      <div class="modal-actions">
        <button @click="handleClose" class="btn-secondary">
          Отмена
        </button>
        <button 
          @click="handleSave" 
          class="btn-primary"
          :disabled="!isFormValid"
        >
          OK
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { OrganizationFormData } from '../../../shared/types'
import { validateFormData } from '../../../shared/utils'

interface Props {
  show: boolean
  isEditing: boolean
  initialData?: OrganizationFormData
}

const props = defineProps<Props>()

const formData = ref<OrganizationFormData>({
  name: '',
  directorName: '',
  phoneNumber: '',
  city: '',
  street: '',
  house: ''
})

const isFormValid = computed(() => {
  return validateFormData(formData.value)
})

watch(() => props.show, (newValue) => {
  if (newValue && props.initialData) {
    formData.value = { ...props.initialData }
  } else if (!newValue) {
    resetForm()
  }
})

const resetForm = () => {
  formData.value = {
    name: '',
    directorName: '',
    phoneNumber: '',
    city: '',
    street: '',
    house: ''
  }
}

const handleClose = () => {
  resetForm()
  emit('close')
}

const handleSave = () => {
  if (isFormValid.value) {
    emit('save', formData.value)
    resetForm()
  }
}

const emit = defineEmits<{
  'close': []
  'save': [data: OrganizationFormData]
}>()
</script>
