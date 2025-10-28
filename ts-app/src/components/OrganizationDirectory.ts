import { Organization, OrganizationFormData, SortConfig, PaginationConfig } from '../../../shared/types'
import { createOrganization } from '../../../shared/utils'
import { testOrganizations } from '../../../shared/data'
import { OrganizationTable } from './OrganizationTable'
import { Pagination } from './Pagination'
import { OrganizationModal } from './OrganizationModal'

export class OrganizationDirectory {
  private organizations: Organization[] = []
  private searchQuery: string = ''
  private sortConfig: SortConfig = { field: 'name', order: 'asc' }
  private paginationConfig: PaginationConfig = {
    currentPage: 1,
    itemsPerPage: 10,
    totalItems: 0
  }
  private searchDebounceTimer: number | null = null

  private table: OrganizationTable
  private pagination: Pagination
  private modal: OrganizationModal

  constructor() {
    this.loadOrganizations()

    this.table = new OrganizationTable(
      this.sortConfig,
      (org) => this.openEditModal(org),
      (id) => this.deleteOrganization(id),
      (field) => this.handleSort(field)
    )

    this.pagination = new Pagination(
      this.paginationConfig,
      (page) => this.goToPage(page)
    )

    this.modal = new OrganizationModal(
      (formData, isEditing, editingId) => this.saveOrganization(formData, isEditing, editingId),
      () => this.render()
    )

    this.render()
    this.bindEvents()
  }

  private loadOrganizations(): void {
    this.organizations = [...testOrganizations]
  }

  private get filteredOrganizations(): Organization[] {
    let filtered = this.organizations
    
    if (this.searchQuery.trim()) {
      filtered = filtered.filter(org => 
        org.directorName.toLowerCase().includes(this.searchQuery.toLowerCase())
      )
    }
    
    return filtered
  }

  private get sortedOrganizations(): Organization[] {
    const sorted = [...this.filteredOrganizations]
    
    sorted.sort((a, b) => {
      const aValue = a[this.sortConfig.field]
      const bValue = b[this.sortConfig.field]
      
      if (this.sortConfig.order === 'asc') {
        return aValue.localeCompare(bValue, 'ru')
      } else {
        return bValue.localeCompare(aValue, 'ru')
      }
    })
    
    return sorted
  }

  private get paginatedOrganizations(): Organization[] {
    const start = (this.paginationConfig.currentPage - 1) * this.paginationConfig.itemsPerPage
    const end = start + this.paginationConfig.itemsPerPage
    return this.sortedOrganizations.slice(start, end)
  }

  private get totalPages(): number {
    return Math.ceil(this.filteredOrganizations.length / this.paginationConfig.itemsPerPage)
  }

  private render(): void {
    const app = document.getElementById('app')!
    app.innerHTML = `
      <div class="container">
        <div class="header">
          <h1>Справочник организаций</h1>
          <div class="controls">
            <input
              id="searchInput"
              type="text"
              placeholder="Найти по ФИО..."
              class="search-input"
              value="${this.searchQuery}"
            />
            <button id="addButton" class="add-button">
              Добавить
            </button>
          </div>
        </div>

        <div class="table-container">
        </div>
      </div>
    `

    this.paginationConfig.totalItems = this.filteredOrganizations.length
    this.table.setSortConfig(this.sortConfig)
    this.table.setOrganizations(this.paginatedOrganizations)
    this.pagination.setConfig(this.paginationConfig)
    
    const tableContainer = document.querySelector('.table-container') as HTMLElement
    if (tableContainer) {
      this.pagination.render(tableContainer, this.totalPages)
    }

    if (this.modal.isOpen()) {
      this.modal.render()
    }

    this.bindEvents()
  }

  private bindEvents(): void {
    const searchInput = document.getElementById('searchInput') as HTMLInputElement
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const inputElement = e.target as HTMLInputElement
        const value = inputElement.value
        
        if (this.searchDebounceTimer) {
          clearTimeout(this.searchDebounceTimer)
        }
        
        this.searchQuery = value
        this.paginationConfig.currentPage = 1
        
        this.searchDebounceTimer = window.setTimeout(() => {
          this.updateTable()
        }, 300)
      })
    }

    const addButton = document.getElementById('addButton')
    if (addButton) {
      addButton.addEventListener('click', () => {
        this.openAddModal()
      })
    }
  }

  private updateTable(): void {
    this.paginationConfig.totalItems = this.filteredOrganizations.length
    this.table.setSortConfig(this.sortConfig)
    this.table.setOrganizations(this.paginatedOrganizations)
    this.pagination.setConfig(this.paginationConfig)
    
    const tableContainer = document.querySelector('.table-container') as HTMLElement
    if (tableContainer) {
      this.pagination.render(tableContainer, this.totalPages)
    }
  }

  private handleSort(field: 'name' | 'directorName'): void {
    if (this.sortConfig.field === field) {
      this.sortConfig.order = this.sortConfig.order === 'asc' ? 'desc' : 'asc'
    } else {
      this.sortConfig.field = field
      this.sortConfig.order = 'asc'
    }
    this.paginationConfig.currentPage = 1
    this.updateTable()
  }

  private goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.paginationConfig.currentPage = page
      this.updateTable()
    }
  }

  private openAddModal(): void {
    this.modal.openAdd()
    this.render()
  }

  private openEditModal(org: Organization): void {
    this.modal.openEdit(org)
    this.render()
  }

  private saveOrganization(formData: OrganizationFormData, isEditing: boolean, editingId: string | null): void {
    if (isEditing && editingId) {
      const index = this.organizations.findIndex(org => org.id === editingId)
      if (index !== -1) {
        this.organizations[index] = {
          ...this.organizations[index],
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
      const newOrg = createOrganization(formData)
      this.organizations.push(newOrg)
    }
    
    this.updateTable()
  }

  private deleteOrganization(id: string): void {
    if (confirm('Вы уверены, что хотите удалить эту организацию?')) {
      this.organizations = this.organizations.filter(org => org.id !== id)
      this.updateTable()
    }
  }
}

