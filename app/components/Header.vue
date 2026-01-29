<template>
    <header class="py-6 bg-white shadow-sm">
        <div class="container mx-auto px-4">
            <div class="flex gap-4 items-center">
                <NuxtLink to="/" class="p-4 bg-black rounded-sm text-white font-bold">
                    Dev
                </NuxtLink>

                <div v-if="!isLoggedIn" class="ml-auto">
                    <NuxtLink to="/auth/login"
                        class="inline-block p-4 rounded-2xl hover:bg-[#EBECFC] hover:underline mr-4">
                        Log in
                    </NuxtLink>

                    <NuxtLink to="/auth/register"
                        class="p-4 text-center rounded-2xl font-bold border border-[#3B49DF] text-[#3B49DF] bg-transparent hover:bg-[#3B49DF] hover:text-white hover:underline w-37.5">
                        Create account
                    </NuxtLink>
                </div>

                <div v-if="isLoggedIn" class="ml-auto">
                    <button @click="handleSignOut" class="cursor-pointer">Log out</button>
                </div>
            </div>
        </div>
    </header>
</template>

<script lang="ts" setup>
const user = useSupabaseUser();
const supabase = useSupabaseClient();

const isLoggedIn = computed(() => {
    return !!user.value;
});

const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) console.error(error);
}
</script>