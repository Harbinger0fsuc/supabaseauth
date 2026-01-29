<template>
    <section>
        <div class="container mx-auto px-4">
            <div class="py-8">
                <div v-if="isActiveSession">
                    <h1 class="text-3xl text-center">Enter some new password</h1>
                    <form @submit.prevent="handleUpdatePassword"
                        class="flex flex-col gap-4 w-full max-w-100 mx-auto mb-4">
                        <input type="password" v-model="newPassword" class="p-2 border-2 rounded-[5px]"
                            placeholder="Password" minlength="8">
                        <button type="submit" class="cursor-pointer p-4 w-full bg-amber-700 text-white rounded-2xl">Set
                            new
                            password</button>
                    </form>
                </div>

                <p v-if="errorMsg" class="text-center text-red-700">{{ errorMsg }}</p>
                <p v-if="successMsg" class="text-center text-green-700">{{ successMsg }}</p>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const supabase = useSupabaseClient()
const isActiveSession = ref(false);
const newPassword = ref("")
const successMsg = ref("")
const errorMsg = ref("")
const router = useRouter()

const handleUpdatePassword = async () => {
    const { error } = await supabase.auth.updateUser({
        password: newPassword.value
    });

    if (error) {
        successMsg.value = "";
        errorMsg.value = error.message;
    } else {
        errorMsg.value = "";
        successMsg.value = "Your password has been updated successfully. Redirecting to home...";
        setTimeout(() => {
            router.push("/");
        }, 3000);
    }
}

onMounted(async () => {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
        isActiveSession.value = false;
        errorMsg.value = "Invalid or expired reset link. Please try again. Loading reset page...";

        setTimeout(() => {
            router.push("/auth/reset");
        }, 3000);
    } else {
        isActiveSession.value = true;
        errorMsg.value = "";
    }
});

definePageMeta({
    middleware: ["auth"],
})
</script>