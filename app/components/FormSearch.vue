<template>
    <form class="relative">
        <input type="text" name="search" id="search"
            class="border-[#EAEAEA] border-2 rounded-sm w-100 max-w-full block h-full p-2 pl-8" v-model="searchQuery">
        <Icon name="tabler:search" class="absolute inset-y-[50%] inset-x-2 translate-y-[-50%]" color="black"
            size="24" />
    </form>
</template>

<script setup lang="ts">
const searchQuery = ref("");
</script>
