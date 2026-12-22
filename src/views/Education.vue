<template>
    <main class="page">
        <h1>Обучение</h1>
        <p class="intro">Учебные курсы и материалы по охране труда и технике безопасности.</p>

        <div class="field search">
            <img class="icon" src="/icons/search.png" alt="">
            <input
                type="search"
                v-model="query"
                placeholder="Поиск по названию"
                aria-label="Поиск по названию"
            >
        </div>

        <section v-if="!courses.length" class="panel blank">
            <img class="art" src="/icons/book.png" alt="">
            <h2>Доступных курсов пока нет</h2>
        </section>

        <section v-else-if="!filteredCourses.length" class="panel blank">
            <p>По запросу ничего не найдено.</p>
            <button class="link" @click="query = ''">Сбросить поиск</button>
        </section>

        <details v-for="course in filteredCourses" :key="course.id" class="panel">
            <summary>{{ course.title }}</summary>
            <p>{{ course.description }}</p>
        </details>
    </main>
</template>

<script>
export default {
    data: function () {
        return {
            query: '',
            courses: []
        }
    },

    computed: {
        filteredCourses: function () {
            const text = this.query.trim().toLowerCase()
            const matches = []

            for (const course of this.courses) {
                if (course.title.toLowerCase().includes(text)) {
                    matches.push(course)
                }
            }

            return matches
        }
    }
}
</script>

<style scoped>
.search {
    max-width: 480px;
    margin-bottom: 20px;
}

details {
    margin-bottom: 12px;
}

summary {
    cursor: pointer;
    font-weight: 600;
}

details p {
    white-space: pre-line;
    margin-top: 12px;
}
</style>
