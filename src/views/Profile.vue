<template>
    <main v-if="session.user" class="page">
        <h1>Личный кабинет</h1>

        <div class="panel profile-info">
            <span class="avatar big">{{ session.user.initial }}</span>
            <div>
                <p>Логин</p>
                <strong>{{ session.user.login }}</strong>
            </div>
            <div>
                <p>Дата регистрации</p>
                <strong>{{ session.user.date }}</strong>
            </div>
            <button class="btn" @click="logout">
                <img class="icon" src="/icons/logout.png" alt="">
                Выйти
            </button>
        </div>

        <div class="columns">
            <section class="panel">
                <h2>Моё обучение</h2>
                <p>Обучение ещё не начато.</p>
                <RouterLink class="link" to="/education">
                    Перейти к курсам
                    <img class="icon" src="/icons/next.png" alt="">
                </RouterLink>
            </section>

            <section class="panel">
                <h2>Результаты и рекомендации</h2>
                <p>Выполненных заданий пока нет.</p>
                <RouterLink class="link" to="/practice">
                    Перейти к практике
                    <img class="icon" src="/icons/next.png" alt="">
                </RouterLink>
            </section>
        </div>

        <section class="panel history">
            <h2>История обучения</h2>
            <p>История пока пуста.</p>
        </section>
    </main>
</template>

<script>
import { session } from '../session.js'

export default {
    data: function () {
        return { session }
    },

    methods: {
        logout: function () {
            session.user = null
            this.$router.replace('/auth')
        }
    }
}
</script>

<style scoped>
.columns {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.columns p {
    margin: 10px 0 24px;
}

.big {
    width: 60px;
    height: 60px;
    font-size: 25px;
}

.profile-info {
    display: flex;
    gap: 20px;
    align-items: center;
    margin: 23px 0 27px;
    flex-wrap: wrap;
}

.profile-info div {
    min-width: 22%;
    max-width: 100%;
    overflow-wrap: anywhere;
}

.profile-info p {
    font-size: 14px;
    margin-bottom: 3px;
}

.profile-info strong {
    font-size: 18px;
}

.profile-info .btn {
    margin-left: auto;
}

.history {
    margin-top: 20px;
}

@media (max-width: 960px) {
    .columns {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 680px) {
    .profile-info {
        gap: 14px;
    }

    .profile-info .btn {
        margin-left: 0;
        width: 100%;
    }

    .profile-info .big {
        display: none;
    }

    .profile-info div {
        flex: 1;
        min-width: 110px;
    }
}
</style>
