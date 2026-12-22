import { reactive } from 'vue'
export const accounts = [
    {
        login: 'demo',
        password: 'demo123',
        date: '19.12.2026'
    }
]

// Общие данные для шапки, страниц и маршрутизатора.
export const session = reactive({
    user: null
})
