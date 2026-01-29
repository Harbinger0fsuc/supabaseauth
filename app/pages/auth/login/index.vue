<template>
    <section>
        <div class="container mx-auto px-4">
            <div class="flex flex-col items-center py-8">
                <NuxtLink to="/" class="inline-block p-4 bg-black rounded-sm text-white font-bold mb-4">
                    Dev
                </NuxtLink>

                <h1 class="font-bold text-3xl mb-4">Join the DEV Community</h1>

                <h2 class="font-bold text-2xl mb-4">Log in</h2>

                <form @submit.prevent="handleLogin" class="flex flex-col gap-4 w-full max-w-100 mx-auto mb-4">
                    <input type="email" v-model="email" class="p-2 border-2 rounded-[5px]" placeholder="Email">
                    <input type="password" v-model="password" class="p-2 border-2 rounded-[5px]" placeholder="Password"
                        minlength="8">
                    <button type="submit"
                        class="cursor-pointer p-4 w-full bg-amber-700 text-white rounded-2xl">Login</button>
                </form>

                <p v-if="errorMsg" class="text-red-700 mb-2">{{ errorMsg }}</p>

                <NuxtLink to="/auth/reset" class="block underline">Forgot your password?</NuxtLink>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const supabase = useSupabaseClient();
const email = ref("");
const password = ref("");
const errorMsg = ref("");

const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
        email: email.value,
        password: password.value
    })

    if (error) {
        console.error(error);
        errorMsg.value = error.message;

        return;
    } else {
        navigateTo("/");
    }
}
definePageMeta({
    layout: false,
    middleware: ["auth"],
})
</script>