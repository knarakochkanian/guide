<template>
  <div class="container">
    <div class="header">
      <h1>Справочник организаций</h1>
      <div class="controls">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Найти по ФИО..."
          class="search-input"
          @input="onSearch"
        />
        <button @click="openAddModal" class="add-button">
          Добавить
        </button>
      </div>
    </div>

    <div class="table-container">
      <OrganizationTable
        :organizations="paginatedOrganizations"
        :sort-config="sortConfig"
        @sort="handleSort"
        @row-click="openEditModal"
        @delete="deleteOrganization"
      />

      <Pagination
        :current-page="paginationConfig.currentPage"
        :total-pages="totalPages"
        @prev-page="goToPage(paginationConfig.currentPage - 1)"
        @next-page="goToPage(paginationConfig.currentPage + 1)"
      />
    </div>

    <OrganizationModal
      :show="showModal"
      :is-editing="isEditing"
      :initial-data="modalInitialData"
      @close="closeModal"
      @save="handleModalSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { Organization, OrganizationFormData, SortConfig, PaginationConfig } from '../../shared/types'
import { createOrganization } from '../../shared/utils'
import { testOrganizations } from '../../shared/data'
import OrganizationTable from './components/OrganizationTable.vue'
import Pagination from './components/Pagination.vue'
import OrganizationModal from './components/OrganizationModal.vue'

// Реактивные данные
const organizations = ref<Organization[]>([])
const searchQuery = ref('')
const showModal = ref(false)
const isEditing = ref(false)
const editingId = ref<string | null>(null)
const sortConfig = ref<SortConfig>({ field: 'name', order: 'asc' })
const paginationConfig = ref<PaginationConfig>({
  currentPage: 1,
  itemsPerPage: 10,
  totalItems: 0
})

const modalInitialData = ref<OrganizationFormData | undefined>(undefined)

// Вычисляемые свойства
const filteredOrganizations = computed(() => {
  let filtered = organizations.value
  
  if (searchQuery.value.trim()) {
    filtered = filtered.filter(org => 
      org.directorName.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }
  
  return filtered
})

const sortedOrganizations = computed(() => {
  const sorted = [...filteredOrganizations.value]
  
  sorted.sort((a, b) => {
    const aValue = a[sortConfig.value.field]
    const bValue = b[sortConfig.value.field]
    
    if (sortConfig.value.order === 'asc') {
      return aValue.localeCompare(bValue, 'ru')
    } else {
      return bValue.localeCompare(aValue, 'ru')
    }
  })
  
  return sorted
})

const paginatedOrganizations = computed(() => {
  const start = (paginationConfig.value.currentPage - 1) * paginationConfig.value.itemsPerPage
  const end = start + paginationConfig.value.itemsPerPage
  return sortedOrganizations.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredOrganizations.value.length / paginationConfig.value.itemsPerPage)
})

// Методы
const loadOrganizations = () => {
  // Загружаем тестовые данные
  organizations.value = [...testOrganizations]
}

const onSearch = () => {
  paginationConfig.value.currentPage = 1
}

const handleSort = (field: 'name' | 'directorName') => {
  if (sortConfig.value.field === field) {
    sortConfig.value.order = sortConfig.value.order === 'asc' ? 'desc' : 'asc'
  } else {
    sortConfig.value.field = field
    sortConfig.value.order = 'asc'
  }
  paginationConfig.value.currentPage = 1
}

const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    paginationConfig.value.currentPage = page
  }
}

const openAddModal = () => {
  isEditing.value = false
  editingId.value = null
  modalInitialData.value = undefined
  showModal.value = true
}

const openEditModal = (org: Organization) => {
  isEditing.value = true
  editingId.value = org.id
  modalInitialData.value = {
    name: org.name,
    directorName: org.directorName,
    phoneNumber: org.phoneNumber,
    city: org.address.city,
    street: org.address.street,
    house: org.address.house
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  modalInitialData.value = undefined
}

const handleModalSave = (formData: OrganizationFormData) => {
  if (isEditing.value && editingId.value) {
    // Редактирование
    const index = organizations.value.findIndex(org => org.id === editingId.value)
    if (index !== -1) {
      organizations.value[index] = {
        ...organizations.value[index],
        name: formData.name,
        directorName: formData.directorName,
        phoneNumber: formData.phoneNumber,
        address: {
          city: formData.city,
          street: formData.street,
          house: formData.house
        }
      }
    }
  } else {
    // Добавление
    const newOrg = createOrganization(formData)
    organizations.value.push(newOrg)
  }
  
  closeModal()
}

const deleteOrganization = (id: string) => {
  if (confirm('Вы уверены, что хотите удалить эту организацию?')) {
    organizations.value = organizations.value.filter(org => org.id !== id)
  }
}

// Жизненный цикл
onMounted(() => {
  loadOrganizations()
})
</script>
