<script>
    import checkMark from '$lib/assets/check.png';
    let { data, form } = $props();
    let selectedCategory = $state('');
</script>

<header>
    <div class="hero-text">
        <h1>HERE'S ANOTHER STINKIN' TODO LIST</h1>
        <p>Add a task.<br>Add a category.<br>Get shtuff done.</p>
    </div>
    <img src={checkMark} alt="check mark" class="hero-img">
</header>

<!-- NEW TASK FORM -->
<section>
    <form action="?/addTask" method="post">
        <div class="container grid">
            <h2>Go ahead ...add another</h2>
            <div class="grid">
                <input type="text" name="title" id="title">
                <label for="title">task name</label>
            </div>
            <div class="grid">
                <select name="category_id" id="category" bind:value={selectedCategory}>
                    <option value="">select a category</option>
                    {#each data.categories as cat}
                        <option value={cat.id}>{cat.name}</option>
                    {/each}
                    <option value="NEW">add new category...</option>
                </select>
                <label for="category">category</label>
            </div>
            <button>add task</button>
        </div>
    </form>
</section>

<!-- TASK LISTS -->
 {#each data.categories as cat}
 <section>
    <div class="container grid">
        <h2>{cat.name}</h2>
        <ul>
            {#each data.tasks.filter(task => task.categoryId === cat.id) as t (t.id)}
                <li>{t.title}</li>
            {/each}
        </ul>
    </div>
 </section>
 {/each}

<!-- NEW CATEGORY FORM -->
{#if selectedCategory === 'NEW'}
<div class="modal-overlay">
    <div class="modal">
        <div class="container grid">
            <h2>Add another category</h2>
            <form action="?/addCategory" method="post" class="grid form">
                <input type="text" name="new_category" id="new_category" class="input">
                <label for="new_category">category name</label>
                <button>add category</button>
            </form>
            <hr>
            <div class="grid">
                <h3>current categories</h3>
                <ul>
                {#each data.categories as cat}
                    <li class="flex-row">
                        <p>{cat.name}</p>
                        <form action="?/deleteCategory" method="post">
                            <input type="hidden" name="category_id" value={cat.id}>
                            <button>Delete</button>
                        </form>
                    </li>
                {/each}
                </ul>
            </div>
            <button onclick={() => selectedCategory = ''}>cancel</button>
        </div>
    </div>
</div>
{/if}


<style>
    header, .container {
        position: relative;
        width: min(90%, 900px);
        margin: 1rem auto;
        padding: 2rem;
        background-color: hsl(0 10% 90% / 0.5);
        display: flex;
        gap: 1rem;

        &::after {
            content: '';
            background-color: hsl(0 10% 10% / 0.5);
            position: absolute;
            inset: 0;
            transform: skewY(-5deg) skewX(5deg);
            z-index: -1;
        }
    }

    hr {
        width: 100%;
    }

    section {
        margin-top: 4rem;
    }

    .hero-text {
        width: 70%;
    }

    .hero-img {
        width: 25%;
        object-fit: contain;
    }

    .grid {
        display: grid;
    }

    .form {
        width: 100%;
    }

    .input {
        padding: 0.5rem;
    }

    .flex-row {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 1rem;
    }

    .modal-overlay {
        position: fixed;
        inset: 0;
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .modal {
        width: min(90%, 400px);
    }
</style>