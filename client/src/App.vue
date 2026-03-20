<script setup lang="ts">
import { computed, ref } from "vue";
import { authClient } from "./lib/auth-client";
import { trpc } from "./lib/trpc";

const sessionState = authClient.useSession();

const email = ref("demo@example.com");
const password = ref("password123");
const name = ref("Demo User");

const loading = ref(false);
const message = ref("");
const me = ref<unknown>(null);

const session = computed(() => sessionState.value.data);
const sessionPending = computed(() => sessionState.value.isPending);
const isSignedIn = computed(() => Boolean(session.value?.user));

async function run(action: () => Promise<void>) {
    loading.value = true;
    message.value = "";

    try {
        await action();
        await sessionState.value.refetch();
    } catch (error) {
        message.value =
            error instanceof Error ? error.message : "Something went wrong";
    } finally {
        loading.value = false;
    }
}

async function signUp() {
    await run(async () => {
        const result = await authClient.signUp.email({
            email: email.value,
            password: password.value,
            name: name.value,
        });

        if (result.error) {
            throw new Error(result.error.message);
        }
    });
}

async function signIn() {
    await run(async () => {
        const result = await authClient.signIn.email({
            email: email.value,
            password: password.value,
        });

        if (result.error) {
            throw new Error(result.error.message);
        }
    });
}

async function signOut() {
    await run(async () => {
        const result = await authClient.signOut();

        if (result.error) {
            throw new Error(result.error.message);
        }

        me.value = null;
    });
}

async function loadMe() {
    await run(async () => {
        me.value = await trpc.me.query();
    });
}
</script>

<template>
    <main class="container">
        <h1>Vue + tRPC + Better Auth Blueprint</h1>
        <p class="sub">
            Composition API with script setup and cookie-based auth.
        </p>

        <section class="card">
            <h2>Auth</h2>
            <label>
                Name
                <input v-model="name" type="text" autocomplete="name" />
            </label>
            <label>
                Email
                <input v-model="email" type="email" autocomplete="email" />
            </label>
            <label>
                Password
                <input
                    v-model="password"
                    type="password"
                    autocomplete="current-password"
                />
            </label>

            <div class="actions">
                <button :disabled="loading" @click="signUp">Sign up</button>
                <button :disabled="loading" @click="signIn">Sign in</button>
                <button :disabled="loading || !isSignedIn" @click="signOut">
                    Sign out
                </button>
            </div>

            <p class="status">
                Session:
                <strong v-if="sessionPending">loading...</strong>
                <strong v-else-if="isSignedIn"
                    >signed in as {{ session?.user?.email }}</strong
                >
                <strong v-else>signed out</strong>
            </p>
        </section>

        <section class="card">
            <h2>tRPC</h2>
            <button :disabled="loading || !isSignedIn" @click="loadMe">
                Call protected me.query()
            </button>

            <pre v-if="me">{{ JSON.stringify(me, null, 2) }}</pre>
            <p v-if="message" class="error">{{ message }}</p>
        </section>
    </main>
</template>

<style scoped>
.container {
    max-width: 760px;
    margin: 2rem auto;
    padding: 0 1rem 2rem;
    font-family: "Avenir Next", "Segoe UI", sans-serif;
}

h1 {
    margin: 0;
}

.sub {
    color: #475569;
}

.card {
    margin-top: 1rem;
    padding: 1rem;
    border: 1px solid #e2e8f0;
    border-radius: 0.75rem;
    background: #fff;
}

label {
    display: block;
    margin: 0.5rem 0;
    font-size: 0.9rem;
}

input {
    width: 100%;
    margin-top: 0.25rem;
    padding: 0.55rem 0.7rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.5rem;
}

.actions {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.75rem;
}

button {
    border: 1px solid #0f172a;
    background: #0f172a;
    color: #fff;
    border-radius: 0.5rem;
    padding: 0.5rem 0.75rem;
    cursor: pointer;
}

button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

.status {
    margin-top: 0.75rem;
}

pre {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 0.5rem;
    padding: 0.75rem;
    overflow-x: auto;
}

.error {
    color: #b91c1c;
}
</style>
