import { Organization, SortConfig } from '../../../shared/types'
import { formatAddress } from '../../../shared/utils'

export class OrganizationTable {
  private organizations: Organization[] = []
  private sortConfig: SortConfig
  private onRowClick: (org: Organization) => void
  private onDelete: (id: string) => void
  private onSort: (field: 'name' | 'directorName') => void

  constructor(
    sortConfig: SortConfig,
    onRowClick: (org: Organization) => void,
    onDelete: (id: string) => void,
    onSort: (field: 'name' | 'directorName') => void
  ) {
    this.sortConfig = sortConfig
    this.onRowClick = onRowClick
    this.onDelete = onDelete
    this.onSort = onSort
  }

  public setOrganizations(organizations: Organization[]): void {
    this.organizations = organizations
    this.render()
  }

  public setSortConfig(sortConfig: SortConfig): void {
    this.sortConfig = sortConfig
  }

  public render(): void {
    const tableContainer = document.querySelector('.table-container')
    if (!tableContainer) return

    const tableHTML = `
      <table class="table">
        <thead>
          <tr>
            <th 
              class="sortable ${this.sortConfig.field === 'name' ? (this.sortConfig.order === 'asc' ? 'asc' : 'desc') : ''}"
              data-field="name"
            >
              Название
            </th>
            <th 
              class="sortable ${this.sortConfig.field === 'directorName' ? (this.sortConfig.order === 'asc' ? 'asc' : 'desc') : ''}"
              data-field="directorName"
            >
              ФИО директора
            </th>
            <th>Номер телефона</th>
            <th>Адрес</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          ${this.organizations.map(org => `
            <tr data-id="${org.id}">
              <td>${org.name}</td>
              <td>${org.directorName}</td>
              <td>${org.phoneNumber}</td>
              <td>${formatAddress(org.address)}</td>
              <td>
                <button class="delete-button" data-id="${org.id}">
                  ✕
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `

    tableContainer.innerHTML = tableHTML
    this.bindEvents()
  }

  private bindEvents(): void {
    const sortableHeaders = document.querySelectorAll('.sortable')
    sortableHeaders.forEach(header => {
      header.addEventListener('click', (e) => {
        const field = (e.target as HTMLElement).dataset.field as 'name' | 'directorName'
        this.onSort(field)
      })
    })

    const tableRows = document.querySelectorAll('tbody tr')
    tableRows.forEach(row => {
      row.addEventListener('click', (e) => {
        const target = e.target as HTMLElement
        if (!target.classList.contains('delete-button')) {
          const id = row.getAttribute('data-id')
          if (id) {
            const org = this.organizations.find(o => o.id === id)
            if (org) {
              this.onRowClick(org)
            }
          }
        }
      })
    })

    const deleteButtons = document.querySelectorAll('.delete-button')
    deleteButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.stopPropagation()
        const id = (e.target as HTMLElement).getAttribute('data-id')
        if (id) {
          this.onDelete(id)
        }
      })
    })
  }
}

