'use strict';

const rows = document.getElementById('rating-rows');
const message = document.getElementById('rating-message');

async function loadRating() {
    try {
        const response = await fetch('http://localhost:3001/api/rating', { cache: 'no-store' });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const { data } = await response.json();
        const newRows = data.map(({ title, year, score }) => {
            const row = document.createElement('tr');
            row.className = 'rating-table__row';
            for (const [column, value] of Object.entries({ title, year, score: score.toFixed(1) })) {
                const cell = row.insertCell();
                cell.className = `rating-table__cell--${column}`;
                cell.textContent = value;
            }
            return row;
        });
        rows.replaceChildren(...newRows);
        message.textContent = '';
    } catch (error) {
        message.textContent = `Не удалось загрузить рейтинг (${error.message}).`;
    } finally {
        setTimeout(loadRating, 5 * 60 * 1000);
    }
}

message.textContent = 'Загрузка рейтинга…';
loadRating();
