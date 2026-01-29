<template>
    <section>
        <div class="container mx-auto px-4">
            <div class="py-8">
                <h1 class="text-3xl text-center">Enter your email and submit to reset it.</h1>
            </div>

            <form @submit.prevent="handleReset" class="flex flex-col gap-4 w-full max-w-100 mx-auto mb-4">
                <input type="email" v-model="email" class="p-2 border-2 rounded-[5px]" placeholder="Email" required>
                <button type="submit"
                    class="cursor-pointer p-4 w-full bg-amber-700 text-white rounded-2xl">Login</button>
            </form>

            <p v-if="errorMsg" class="text-center text-red-700">{{ errorMsg }}</p>
            <p v-if="successMsg" class="text-center text-green-700">{{ successMsg }}</p>
        </div>
    </section>
</template>

<script setup lang="ts">
const supabase = useSupabaseClient()
const email = ref("");
const errorMsg = ref("")
const successMsg = ref("")

const handleReset = async () => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email.value, {
        redirectTo: `${window.location.origin}/auth/update`,
    })

    console.log(window.location.origin);

    if (error) {
        console.log(error);

        errorMsg.value = error.message;
        successMsg.value = "";
    } else {
        errorMsg.value = "";
        successMsg.value = "Check your email for the password reset link.";
        email.value = "";
    }
}

definePageMeta({
    middleware: ["auth"],
})
</script>