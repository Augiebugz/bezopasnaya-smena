<template>
    <main class="auth">
        <form class="auth-box panel" @submit.prevent="submitForm" @input="error = ''" novalidate>
            <h1>{{ register ? 'Регистрация' : 'Вход в систему' }}</h1>
            <p v-if="register" class="intro">Придумайте логин и пароль для входа.</p>
            <p v-else class="intro">Войдите, чтобы продолжить обучение.</p>

            <label for="login">Логин</label>
            <div class="field">
                <img class="icon" src="/icons/person.png" alt="">
                <input
                    id="login"
                    v-model="login"
                    :placeholder="register ? 'Придумайте логин' : 'Введите логин'"
                    maxlength="40"
                    autocomplete="off"
                    required
                >
            </div>

            <label for="password">Пароль</label>
            <div class="field">
                <img class="icon" src="/icons/lock.png" alt="">
                <input
                    id="password"
                    class="password"
                    v-model="password"
                    :type="showPassword ? 'text' : 'password'"
                    :placeholder="register ? 'Придумайте пароль' : 'Введите пароль'"
                    autocomplete="off"
                    required
                >
                <button
                    type="button"
                    class="eye"
                    @click="showPassword = !showPassword"
                    :aria-pressed="showPassword"
                    :aria-label="showPassword ? 'Скрыть пароль' : 'Показать пароль'"
                >
                    <img class="icon" src="/icons/eye.png" alt="">
                </button>
            </div>

            <p v-if="error" role="alert" class="error">{{ error }}</p>

            <button class="btn primary" type="submit">
                {{ register ? 'Зарегистрироваться' : 'Войти' }}
                <img class="icon" src="/icons/next-white.png" alt="">
            </button>

            <p class="switch">
                {{ register ? 'Уже есть учётная запись?' : 'Нет учётной записи?' }}
                <button class="link" type="button" @click="toggleForm">
                    {{ register ? 'Войти' : 'Зарегистрироваться' }}
                </button>
            </p>
        </form>
    </main>
</template>

<script>
import { accounts, session } from '../session.js'

export default {
    data: function () {
        return {
            register: false,
            showPassword: false,
            login: '',
            password: '',
            error: ''
        }
    },

    methods: {
        toggleForm: function () {
            this.login = ''
            this.password = ''
            this.error = ''
            this.showPassword = false
            this.register = !this.register
        },

        submitForm: function () {
            const name = this.login.trim()
            this.error = ''
            if (!name || !this.password.trim()) {
                this.error = 'Заполните все поля.'
                return
            }
            // Уникальным должен быть только логин. Регистр букв не учитывается.
            let account = null
            for (const item of accounts) {
                if (item.login.toLowerCase() === name.toLowerCase()) {
                    account = item
                    break
                }
            }
            if (this.register) {
                if (account) {
                    this.error = 'Этот логин уже занят.'
                    return
                }
                account = {
                    login: name,
                    password: this.password,
                    date: new Date().toLocaleDateString('ru-RU')
                }
                accounts.push(account)
            } else if (!account || account.password !== this.password) {
                this.error = 'Неверный логин или пароль.'
                return
            }

            session.user = {
                login: account.login,
                initial: account.login.charAt(0).toUpperCase(),
                date: account.date
            }
            this.$router.replace('/education')
        }
    }
}
</script>

<style scoped>
.auth {
    min-height: calc(100vh - 76px);
    display: grid;
    place-items: center;
    padding: 36px 16px 60px;
}

.auth-box {
    width: min(100%, 454px);
    padding: 34px 38px;
    box-shadow: 0 7px 24px #213b5210;
    border-radius: 13px;
}

.auth h1 {
    font-size: 28px;
}

.auth .intro {
    margin-bottom: 22px;
}

.auth label {
    display: block;
    font-size: 14px;
    font-weight: 600;
    margin-top: 16px;
}

.auth .primary {
    width: 100%;
    margin-top: 22px;
    min-height: 47px;
    font-size: 16px;
}

.auth .switch {
    border-top: 1px solid var(--line);
    padding-top: 19px;
    display: flex;
    gap: 6px;
    justify-content: center;
    flex-wrap: wrap;
    font-size: 14px;
    margin-top: 19px;
}

.auth .link {
    font-size: 14px;
}

.error {
    font-size: 14px;
    color: #a42a2a;
    margin-top: 14px;
}

.eye {
    position: absolute;
    right: 3px;
    top: 2px;
    width: 41px;
    height: 42px;
    display: grid;
    place-items: center;
}

.field .password {
    padding-right: 46px;
}

@media (max-width: 680px) {
    .auth {
        padding: 22px 14px;
    }

    .auth-box {
        padding: 26px 21px;
    }
}
</style>
