import { api } from '../api.js';
import { formatMoney } from '../utils/format.js';
import { showErrorModal } from '../utils/status.js';

export class TestView {
    async mount(container) {
        this.container = container;
        container.innerHTML = `<div class="dashboard"><p>Загрузка...</p></div>`;

        try {
            const res = await api.get('/debts');
            this.debts = res.debts;
            this.render(container);
        } catch (err) {
            showErrorModal(err.message);
        }

    }

    render(container) {

        let totalDebt = 0;
        let totalPaid = 0;
        let totalPlannned = 0;

        this.debts.forEach(debt => {
            if (!debt.parent_id) {
                totalDebt += parseFloat(debt.total_amount);
                totalPaid += parseFloat(debt.paid_amount || 0);
                totalPlannned += parseFloat(debt.planned_amount || 0); 
            }
        });

        let html = `
            <div class="dashboard" style="max-width: 1100px;">
                <header>
                    <h1>Тестовая страница</h1>
                    <button id="back-btn" style="width:auto; padding: 5px 15px;">&#8592; Назад</button>
                </header>
        `;

        html += `
            <div style="margin-bottom: 15px;">
                <span><strong>totalDebt:</strong> ${formatMoney(totalDebt)}</span>
                <span><strong>totalPaid:</strong> ${formatMoney(totalPaid)}</span>
                <span><strong>totalPlannned:</strong> ${formatMoney(totalPlannned)}</span>
            </div>

            <div style="display: grid; grid-template-columns: repeat(4, 1fr);">
                <h2>Имя</h2>                
                <h2>Общая сумма</h2>                 
                <h2>Внесенная сумма</h2>                   
                <h2>Запланированная сумма</h2>                   
            </div>
        `;
         
        this.debts.forEach(debt => {
            const paid = parseFloat(debt.paid_amount) || 0;
            const planned = parseFloat(debt.paid_amount) || 0;
            const total = parseFloat(debt.total_amount) || 0;

            html += `
                <div style="display: grid; grid-template-columns: repeat(4, 1fr);">
                    <span>${debt.name}</span>
                    <span>${formatMoney(total)}</span>
                    <span>${formatMoney(debt.paid_amount)}</span>
                    <span>${formatMoney(debt.planned_amount)}</span>
                </div>
            `;
        });

        html += `</div>`;

        container.innerHTML = html;
    }
}