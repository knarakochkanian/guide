<template>
  <div>
    <table class="table">
      <thead>
        <tr>
          <th 
            class="sortable"
            :class="{ asc: sortConfig.field === 'name' && sortConfig.order === 'asc', desc: sortConfig.field === 'name' && sortConfig.order === 'desc' }"
            @click="$emit('sort', 'name')"
          >
            Название
          </th>
          <th 
            class="sortable"
            :class="{ asc: sortConfig.field === 'directorName' && sortConfig.order === 'asc', desc: sortConfig.field === 'directorName' && sortConfig.order === 'desc' }"
            @click="$emit('sort', 'directorName')"
          >
            ФИО директора
          </th>
          <th>Номер телефона</th>
          <th>Адрес</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr 
          v-for="org in organizations" 
          :key="org.id"
          @click="$emit('row-click', org)"
        >
          <td>{{ org.name }}</td>
          <td>{{ org.directorName }}</td>
          <td>{{ org.phoneNumber }}</td>
          <td>{{ formatAddress(org.address) }}</td>
          <td @click.stop>
            <button @click="$emit('delete', org.id)" class="delete-button">
              ✕
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import type { Organization, SortConfig } from '../../../shared/types'
import { formatAddress } from '../../../shared/utils'

interface Props {
  organizations: Organization[]
  sortConfig: SortConfig
}

defineProps<Props>()
defineEmits<{
  'sort': [field: 'name' | 'directorName']
  'row-click': [org: Organization]
  'delete': [id: string]
}>()
</script>
