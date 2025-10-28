import { Organization, OrganizationFormData } from '../../../shared/types'
import { validateFormData } from '../../../shared/utils'

export class OrganizationModal {
  private isVisible: boolean = false
  private isEditing: boolean = false
  private editingId: string | null = null
  private formData: OrganizationFormData = {
    name: '',
    directorName: '',
    phoneNumber: '',
    city: '',
    street: '',
    house: ''
  }
  private onSave: (formData: OrganizationFormData, isEditing: boolean, editingId: string | null) => void
  private onClose: () => void

  constructor(
    onSave: (formData: OrganizationFormData, isEditing: boolean, editingId: string | null) => void,
    onClose: () => void
  ) {
    this.onSave = onSave
    this.onClose = onClose
  }

  public openAdd(): void {
    this.isVisible = true
    this.isEditing = false
    this.editingId = null
    this.resetForm()
    this.render()
    this.bindEvents()
  }

  public openEdit(org: Organization): void {
    this.isVisible = true
    this.isEditing = true
    this.editingId = org.id
    this.formData = {
      name: org.name,
      directorName: org.directorName,
      phoneNumber: org.phoneNumber,
      city: org.address.city,
      street: org.address.street,
      house: org.address.house
    }
    this.render()
    this.bindEvents()
  }

  public close(): void {
    this.isVisible = false
    this.resetForm()
  }

  public isOpen(): boolean {
    return this.isVisible
  }

  public render(): void {
    const app = document.getElementById('app')
    if (!app) return

    const existingModal = document.getElementById('modal')
    if (existingModal) {
      existingModal.remove()
    }

    if (!this.isVisible) return

    const modalHTML = `
      <div class="modal" id="modal">
        <div class="modal-content">
          <div class="modal-header">
            <h2>${this.isEditing ? 'Редактировать организацию' : 'Добавить организацию'}</h2>
          </div>
          
          <div class="form-group">
            <label>Название</label>
            <input id="formName" type="text" value="${this.formData.name}" />
          </div>
          
          <div class="form-group">
            <label>ФИО директора</label>
            <input id="formDirectorName" type="text" value="${this.formData.directorName}" />
          </div>
          
          <div class="form-group">
            <label>Номер телефона</label>
            <input id="formPhoneNumber" type="text" value="${this.formData.phoneNumber}" />
          </div>
          
          <div class="address-group">
            <div class="form-group">
              <label>Город</label>
              <input id="formCity" type="text" value="${this.formData.city}" />
            </div>
            <div class="form-group">
              <label>Улица</label>
              <input id="formStreet" type="text" value="${this.formData.street}" />
            </div>
            <div class="form-group">
              <label>Дом</label>
              <input id="formHouse" type="text" value="${this.formData.house}" />
            </div>
          </div>
          
          <div class="modal-actions">
            <button id="cancelButton" class="btn-secondary">
              Отмена
            </button>
            <button 
              id="saveButton" 
              class="btn-primary"
              ${!this.isFormValid() ? 'disabled' : ''}
            >
              OK
            </button>
          </div>
        </div>
      </div>
    `

    app.insertAdjacentHTML('beforeend', modalHTML)
  }

  private bindEvents(): void {
    const modal = document.getElementById('modal')
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.close()
          this.onClose()
        }
      })
    }

    const cancelButton = document.getElementById('cancelButton')
    if (cancelButton) {
      cancelButton.addEventListener('click', () => {
        this.close()
        this.onClose()
      })
    }

    const saveButton = document.getElementById('saveButton')
    if (saveButton) {
      saveButton.addEventListener('click', () => {
        this.handleSave()
      })
    }

    const formInputs = ['formName', 'formDirectorName', 'formPhoneNumber', 'formCity', 'formStreet', 'formHouse']
    formInputs.forEach(inputId => {
      const input = document.getElementById(inputId) as HTMLInputElement
      if (input) {
        input.addEventListener('input', () => {
          this.updateFormData()
        })
      }
    })
  }

  private updateFormData(): void {
    const formName = document.getElementById('formName') as HTMLInputElement
    const formDirectorName = document.getElementById('formDirectorName') as HTMLInputElement
    const formPhoneNumber = document.getElementById('formPhoneNumber') as HTMLInputElement
    const formCity = document.getElementById('formCity') as HTMLInputElement
    const formStreet = document.getElementById('formStreet') as HTMLInputElement
    const formHouse = document.getElementById('formHouse') as HTMLInputElement

    if (formName && formDirectorName && formPhoneNumber && formCity && formStreet && formHouse) {
      this.formData = {
        name: formName.value,
        directorName: formDirectorName.value,
        phoneNumber: formPhoneNumber.value,
        city: formCity.value,
        street: formStreet.value,
        house: formHouse.value
      }

      const saveButton = document.getElementById('saveButton') as HTMLButtonElement
      if (saveButton) {
        saveButton.disabled = !this.isFormValid()
      }
    }
  }

  private handleSave(): void {
    if (!this.isFormValid()) return
    this.onSave(this.formData, this.isEditing, this.editingId)
    this.close()
    this.onClose()
  }

  private isFormValid(): boolean {
    return validateFormData(this.formData)
  }

  private resetForm(): void {
    this.formData = {
      name: '',
      directorName: '',
      phoneNumber: '',
      city: '',
      street: '',
      house: ''
    }
  }
}

