export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    ssr: true,
    modules: ['@pinia/nuxt'],
    css: ['./app/assets/scss/main.scss'],
    runtimeConfig: {
        public: {
            apiBaseUrl: 'http://localhost:5012/api/'
        }
    },
    app: {
        head: {
            charset: 'utf-8',
            viewport: 'width=device-width, initial-scale=1',
            title: 'Quests Backoffice',
            htmlAttrs: {
                lang: 'fr'
            },
            meta: [
                { name: 'description', content: 'Gestion des quêtes et joueurs' }
            ]
        }
    }
})