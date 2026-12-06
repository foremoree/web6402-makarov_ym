'use strict';

const form = document.getElementById('login-form');
const { login, password, consent } = form.elements;
const message = form.querySelector('.login-form__message');
const submitButton = form.querySelector('button[type="submit"]');
const api = 'http://localhost:3001';
const fields = [login, password, consent];

function validateField(field) {
    const errors = {
        login: login.value.trim().length < login.minLength
            ? 'Введите логин из трёх или более символов.'
            : '',
        password: password.value.length < password.minLength
            ? 'Введите пароль из шести или более символов.'
            : '',
        consent: consent.checked ? '' : 'Подтвердите согласие.',
    };
    const error = errors[field.name];
    document.getElementById(field.getAttribute('aria-describedby')).textContent = error;
    field.setAttribute('aria-invalid', String(Boolean(error)));
    return !error;
}

form.addEventListener('input', (event) => {
    validateField(event.target);
});

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const results = fields.map(validateField);
    const invalidIndex = results.indexOf(false);
    if (invalidIndex !== -1) {
        message.textContent = '';
        fields[invalidIndex].focus();
        return;
    }

    submitButton.disabled = true;
    message.textContent = 'Отправляем…';
    try {
        const response = await fetch(new URL(form.getAttribute('action'), api), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                login: login.value.trim(),
                password: password.value,
                consent: consent.checked,
            }),
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        message.textContent = 'Данные отправлены.';
    } catch (error) {
        message.textContent = `Не удалось отправить данные (${error.message}).`;
    } finally {
        submitButton.disabled = false;
    }
});
