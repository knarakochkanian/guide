export interface PaginationConfig {
  currentPage: number
  itemsPerPage: number
  totalItems: number
}

export class Pagination {
  private config: PaginationConfig
  private onPageChange: (page: number) => void

  constructor(config: PaginationConfig, onPageChange: (page: number) => void) {
    this.config = config
    this.onPageChange = onPageChange
  }

  public setConfig(config: PaginationConfig): void {
    this.config = config
  }

  public render(_container: HTMLElement, totalPages: number): void {
    const paginationHTML = `
      <div class="pagination">
        <button 
          id="prevButton"
          ${this.config.currentPage === 1 ? 'disabled' : ''}
        >
          Назад
        </button>
        <span class="pagination-info">
          Страница ${this.config.currentPage} из ${totalPages}
        </span>
        <button 
          id="nextButton"
          ${this.config.currentPage === totalPages ? 'disabled' : ''}
        >
          Вперед
        </button>
      </div>
    `

    const tableContainer = document.querySelector('.table-container')
    if (tableContainer) {
      const existingPagination = tableContainer.querySelector('.pagination')
      if (existingPagination) {
        existingPagination.remove()
      }
      tableContainer.insertAdjacentHTML('beforeend', paginationHTML)
      
      this.bindEvents(totalPages)
    }
  }

  private bindEvents(totalPages: number): void {
    const prevButton = document.getElementById('prevButton')
    if (prevButton) {
      const clonedPrev = prevButton.cloneNode(true)
      prevButton.parentNode?.replaceChild(clonedPrev, prevButton)
      clonedPrev.addEventListener('click', () => {
        if (this.config.currentPage > 1) {
          this.onPageChange(this.config.currentPage - 1)
        }
      })
    }

    const nextButton = document.getElementById('nextButton')
    if (nextButton) {
      const clonedNext = nextButton.cloneNode(true)
      nextButton.parentNode?.replaceChild(clonedNext, nextButton)
      clonedNext.addEventListener('click', () => {
        if (this.config.currentPage < totalPages) {
          this.onPageChange(this.config.currentPage + 1)
        }
      })
    }
  }

  public update(): void {
    const tableContainer = document.querySelector('.table-container')
    if (!tableContainer) return

    const prevButton = document.getElementById('prevButton') as HTMLButtonElement
    const nextButton = document.getElementById('nextButton') as HTMLButtonElement
    const paginationInfo = document.querySelector('.pagination-info') as HTMLElement
    const totalPages = Math.ceil(this.config.totalItems / this.config.itemsPerPage)

    if (prevButton) {
      prevButton.disabled = this.config.currentPage === 1
    }
    if (nextButton) {
      nextButton.disabled = this.config.currentPage === totalPages
    }
    if (paginationInfo) {
      paginationInfo.textContent = `Страница ${this.config.currentPage} из ${totalPages}`
    }
  }
}

