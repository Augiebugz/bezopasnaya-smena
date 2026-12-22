<template>
    <header class="top">
        <div class="brand">
            <img class="logo" src="/icons/logo.png" alt="">
            <div>
                <b>Безопасная смена</b>
                <small>Охрана труда и техника безопасности</small>
            </div>
        </div>

        <nav v-if="session.user" aria-label="Основное меню">
            <RouterLink class="nav-item" to="/education">
                <img class="icon" src="/icons/book.png" alt="">
                Обучение
            </RouterLink>
            <RouterLink class="nav-item" to="/practice">
                <img class="icon" src="/icons/helmet.png" alt="">
                Практика
            </RouterLink>
        </nav>

        <RouterLink
            v-if="session.user"
            class="account"
            to="/profile"
            aria-label="Личный кабинет"
        >
            <span class="avatar">{{ session.user.initial }}</span>
            <span>Личный кабинет</span>
        </RouterLink>
    </header>
</template>

<script>
import { session } from '../session.js'

export default {
    data: function () {
        return { session }
    }
}
</script>

<style scoped>
.top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 20px;
    min-height: 76px;
    padding: 12px max(4%, (100% - 1140px) / 2);
    border-bottom: 1px solid var(--line);
    background: white;
}

.brand, .nav-item, .account {
    display: flex;
    align-items: center;
    gap: 9px;
}

.brand {
    gap: 12px;
}

.logo {
    width: 44px;
    height: 48px;
    display: block;
    flex-shrink: 0;
}

.brand b {
    display: block;
    font-size: 20px;
    letter-spacing: -.5px;
    line-height: 1.25;
}

.brand small {
    display: block;
    font-size: 13px;
    color: var(--muted);
    margin-top: 2px;
}

nav {
    display: flex;
    gap: 8px;
}

.nav-item, .account {
    padding: 10px 14px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 15px;
    font-weight: 600;
}

.account {
    padding: 6px 12px;
    font-weight: 500;
}

.nav-item:hover, .account:hover {
    background: var(--paper);
}

a[aria-current] {
    background: #e6eff5;
    color: #214e6d;
}

@media (max-width: 960px) {
    nav {
        order: 3;
        width: 100%;
        justify-content: center;
    }

    .top {
        gap: 12px;
    }
}

@media (max-width: 680px) {
    .brand small {
        max-width: 205px;
        font-size: 11px;
        line-height: 1.25;
    }

    .brand b {
        font-size: 17px;
    }

    .brand {
        gap: 9px;
        flex: 1;
    }

    .logo {
        width: 37px;
        height: 42px;
    }

    .account span:last-child {
        display: none;
    }

    .top {
        padding: 12px 4%;
        gap: 8px;
    }

    .account {
        padding: 4px;
    }

    nav {
        gap: 2px;
        flex-wrap: wrap;
    }

    .nav-item {
        justify-content: center;
        flex: 1 1 auto;
        padding: 10px 4px;
        font-size: 14px;
        gap: 6px;
    }
}
</style>
