<template>
    <div class="article-form-page">
        <form class="article-form card" @submit.prevent="submitForm">
            <div class="field">
                <label for="name">Artikelname</label>
                <input
                    id="name"
                    v-model.trim="form.name"
                    type="text"
                    placeholder="Artikelname eingeben"
                    :class="{ invalid: errors.name }"
                    maxlength="80"
                >
                <small v-if="errors.name" class="error-text">{{ errors.name }}</small>
            </div>

            <div class="field">
                <label for="price">Preis in €</label>
                <input
                    id="price"
                    v-model="form.price"
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder="z. B. 19.99"
                    :class="{ invalid: errors.price }"
                >
                <small v-if="errors.price" class="error-text">{{ errors.price }}</small>
            </div>

            <div class="field">
                <label for="description">Beschreibung</label>
                <textarea
                    id="description"
                    v-model.trim="form.description"
                    rows="5"
                    placeholder="Beschreibung eingeben"
                    :class="{ invalid: errors.description }"
                    maxlength="1000"
                ></textarea>
                <small v-if="errors.description" class="error-text">{{ errors.description }}</small>
            </div>

            <div v-if="generalErrors.length" class="error-box">
                <strong>Fehler:</strong>
                <ul>
                    <li v-for="(error, index) in generalErrors" :key="index">{{ error }}</li>
                </ul>
            </div>

            <div v-if="successMessage" class="success-box">
                {{ successMessage }}
            </div>

            <div class="button-group">
                <button type="submit" class="primary-btn" :disabled="saving">
                    {{ saving ? 'Speichert...' : 'Speichern' }}
                </button>

                <button type="button" class="secondary-btn" @click="resetForm">
                    Abbrechen
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { reactive, ref, watch } from 'vue';

const form = reactive({
    name: '',
    price: '',
    description: '',
});

const errors = reactive({
    name: '',
    price: '',
    description: '',
});

const generalErrors = ref([]);
const successMessage = ref('');
const saving = ref(false);

function euroToCents(value) {
    const normalized = String(value).replace(',', '.');
    const number = Number(normalized);
    return Number.isFinite(number) ? Math.round(number * 100) : 0;
}

function clearErrors() {
    errors.name = '';
    errors.price = '';
    errors.description = '';
    generalErrors.value = [];
}

function validateForm() {
    clearErrors();

    let valid = true;

    if (!form.name || form.name.trim().length === 0) {
        errors.name = 'Artikelname darf nicht leer sein.';
        generalErrors.value.push(errors.name);
        valid = false;
    }

    const priceNumber = Number(String(form.price).replace(',', '.'));
    if (!form.price || Number.isNaN(priceNumber) || priceNumber <= 0) {
        errors.price = 'Preis muss größer als 0 sein.';
        generalErrors.value.push(errors.price);
        valid = false;
    }

    if (!form.description || form.description.trim().length === 0) {
        errors.description = 'Beschreibung darf nicht leer sein.';
        generalErrors.value.push(errors.description);
        valid = false;
    }

    return valid;
}

function resetForm() {
    form.name = '';
    form.price = '';
    form.description = '';
    clearErrors();
}

function formatPrice(value) {
    const number = Number(value ?? 0);
    return new Intl.NumberFormat('de-DE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(number / 100);
}

async function submitForm() {
    successMessage.value = '';

    if (!validateForm()) {
        return;
    }

    saving.value = true;

    try {
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

        const response = await fetch('/articles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {}),
            },
            body: JSON.stringify({
                name: form.name,
                price: euroToCents(form.price),
                description: form.description,
            }),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            if (data.errors) {
                generalErrors.value = Object.values(data.errors).flat();
            } else {
                generalErrors.value = [data.message || 'Artikel konnte nicht gespeichert werden.'];
            }
            return;
        }

        resetForm();
        successMessage.value = data.message || 'Artikel erfolgreich gespeichert.';
    } catch (error) {
        generalErrors.value = ['Netzwerkfehler beim Speichern.'];
    } finally {
        saving.value = false;
    }
}

watch(() => form.name, () => {
    if (errors.name) errors.name = '';
});

watch(() => form.price, () => {
    if (errors.price) errors.price = '';
});

watch(() => form.description, () => {
    if (errors.description) errors.description = '';
});
</script>

<style scoped>
.article-form-page {
    max-width: 760px;
    margin: 0 auto;
    padding: 24px;
    font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: #0f172a;
}

.card {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 24px;
    box-shadow: 0 20px 60px rgba(15, 23, 42, 0.08);
    padding: 24px;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 18px;
}

label {
    font-weight: 700;
    font-size: 14px;
    color: #334155;
}

input,
textarea {
    width: 100%;
    border: 1px solid #cbd5e1;
    border-radius: 14px;
    padding: 14px 16px;
    font-size: 16px;
    outline: none;
    transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease;
    background: #fff;
}

input:focus,
textarea:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
}

.invalid {
    border-color: #ef4444;
    box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.10);
}

.error-text {
    color: #dc2626;
    font-size: 13px;
}

.error-box,
.success-box {
    border-radius: 16px;
    padding: 14px 16px;
    margin-bottom: 18px;
}

.error-box {
    background: #fef2f2;
    border: 1px solid #fecaca;
    color: #991b1b;
}

.success-box {
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    color: #166534;
}

.button-group {
    display: flex;
    gap: 12px;
    margin-top: 8px;
}

.primary-btn,
.secondary-btn {
    border: none;
    border-radius: 14px;
    padding: 12px 16px;
    font-weight: 700;
    cursor: pointer;
    transition: transform .15s ease, box-shadow .15s ease, opacity .15s ease;
}

.primary-btn {
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
    color: #fff;
}

.secondary-btn {
    background: #e2e8f0;
    color: #0f172a;
}

.primary-btn:hover,
.secondary-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 18px rgba(15, 23, 42, 0.12);
}

.primary-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
}

ul {
    margin: 8px 0 0;
    padding-left: 18px;
}
</style>
