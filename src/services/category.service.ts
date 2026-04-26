import axios from 'axios'
import type { Category } from '../models/category.model'

const api = 'https://localhost:7262/api/categories'

export const CategoryService = {
  create(data: Category) {
    return axios.post<Category>(api, data)
  },

  getAll() {
    return axios.get<Category[]>(api)
  },

  getById(id: number) {
    return axios.get<Category>(`${api}/${id}`)
  },

  update(data: Category) {
    return axios.put(`${api}/${data.categoryID}`, data)
  },

  delete(id: number) {
    return axios.delete(`${api}/${id}`)
  },
}
