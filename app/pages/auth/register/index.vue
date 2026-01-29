<template>
    <section>
        <div class="container mx-auto px-4">
            <div class="flex flex-col items-center py-8">
                <NuxtLink to="/" class="inline-block p-4 bg-black rounded-sm text-white font-bold mb-4">
                    Dev
                </NuxtLink>

                <h1 class="font-bold text-3xl mb-4">Join the DEV Community</h1>

                <h3 class="font-bold text-2xl mb-4">Register</h3>

                <form @submit.prevent="handleRegistration" class="flex flex-col gap-4 w-full max-w-100 mx-auto mb-4">
                    <input type="email" v-model="email" class="p-2 border-2 rounded-[5px]" placeholder="Email">
                    <input type="password" v-model="password" class="p-2 border-2 rounded-[5px]" placeholder="Password"
                        minlength="8">
                    <button type="submit"
                        class="cursor-pointer p-4 w-full bg-amber-700 text-white rounded-2xl">Submit</button>
                </form>

                <p v-if="errorMsg" class="text-red-700 mb-2">{{ errorMsg }}</p>

                <p v-if="successMsg" class="text-green-700 mb-2">{{ successMsg }}</p>

                <NuxtLink class="inline-block underline mb-2" to="/auth/login">Already have an account?</NuxtLink>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const supabase = useSupabaseClient();
const email = ref("");
const password = ref("");
const errorMsg = ref("");
const successMsg = ref("");

const handleRegistration = async () => {
    const { data, error } = await supabase.auth.signUp({
        email: email.value,
        password: password.value
    })

    if (error) {
        errorMsg.value = error.message;
    } else if (data.user?.identities?.length === 0) {
        errorMsg.value = "User already exists";
    } else {
        errorMsg.value = "";
        successMsg.value = "Success! Please check your inbox.";
        email.value = "";
        password.value = "";
    }
}

definePageMeta({
    layout: false,
    middleware: ["auth"],
})
</script>