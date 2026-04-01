/**
 * 📚 DOM Exercises - JavaScript Solution
 * File: js/main.js
 * 5 bài tập tính toán cơ bản với DOM manipulation
 */

(function() {
    'use strict';

    // ===== CONFIG =====
    const CONFIG = { 
        USD_RATE: 23500, 
        LOCALE: 'vi-VN' 
    };

    // ===== UTILITIES =====
    const U = {
        // Format số theo locale Việt Nam
        fmt: n => new Intl.NumberFormat(CONFIG.LOCALE).format(n),
        
        // Lấy giá trị số từ input
        val: id => {
            const v = parseFloat(document.getElementById(id)?.value);
            return isNaN(v) ? null : v;
        },
        
        // Hiển thị kết quả vào element
        show: (id, msg) => { 
            const el = document.getElementById(id); 
            if(el) el.textContent = msg; 
        },
        
        // Validate input không rỗng và là số hợp lệ
        valid: (...ids) => ids.every(id => {
            const v = document.getElementById(id)?.value?.trim();
            return v !== '' && !isNaN(parseFloat(v));
        })
    };

    // ===== BÀI 1: Tính lương =====
    function initSalary() {
        document.getElementById('btnSalary')?.addEventListener('click', () => {
            if(!U.valid('inputNum1','inputNum2')) {
                return U.show('txtSalary','⚠️ Nhập đầy đủ số hợp lệ!');
            }
            const salary = U.val('inputNum1') * U.val('inputNum2');
            U.show('txtSalary', ` ${U.fmt(salary)} nghìn đồng`);
        });
    }

    // ===== BÀI 2: Tính trung bình =====
    function initAverage() {
        document.getElementById('btnTB')?.addEventListener('click', () => {
            const ids = ['num1','num2','num3','num4','num5'];
            if(!U.valid(...ids)) {
                return U.show('txtTB','⚠️ Nhập đầy đủ 5 số!');
            }
            const nums = ids.map(id => U.val(id));
            const avg = nums.reduce((a,b) => a+b, 0) / nums.length;
            U.show('txtTB', ` Trung bình: ${avg.toFixed(2)}`);
        });
    }

    // ===== BÀI 3: Quy đổi tiền =====
    function initCurrency() {
        document.getElementById('btnCurrency')?.addEventListener('click', () => {
            if(!U.valid('usd')) {
                return U.show('txtCurrency','⚠️ Nhập số USD hợp lệ!');
            }
            const usd = U.val('usd');
            const vnd = usd * CONFIG.USD_RATE;
            U.show('txtCurrency', ` ${U.fmt(usd)} USD = ${U.fmt(vnd)} VND`);
        });
    }

    // ===== BÀI 4: Hình chữ nhật =====
    function initRectangle() {
        document.getElementById('btnCal')?.addEventListener('click', () => {
            if(!U.valid('width','height')) {
                return U.show('txtCal','⚠️ Nhập chiều dài và rộng!');
            }
            const l = U.val('width');
            const w = U.val('height');
            
            if(l <= 0 || w <= 0) {
                return U.show('txtCal','⚠️ Kích thước phải > 0!');
            }
            
            const area = l * w;
            const perimeter = (l + w) * 2;
            U.show('txtCal', ` Diện tích: ${area.toFixed(2)} | Chu vi: ${perimeter.toFixed(2)}`);
        });
    }

    // ===== BÀI 5: Tổng 2 ký số =====
    function initDigitSum() {
        document.getElementById('btnSum')?.addEventListener('click', () => {
            if(!U.valid('number')) {
                return U.show('txtSum','⚠️ Nhập số hợp lệ!');
            }
            const n = Math.abs(Math.floor(U.val('number')));
            
            if(n < 10 || n > 99) {
                return U.show('txtSum','⚠️ Nhập số từ 10-99!');
            }
            
            const tens = Math.floor(n / 10);
            const units = n % 10;
            U.show('txtSum', ` ${n} → ${tens}+${units} = ${tens+units}`);
        });
    }

    // ===== ENTER KEY SUPPORT =====
    function initEnterKey() {
        document.querySelectorAll('input[type="number"]').forEach(input => {
            input.addEventListener('keypress', e => {
                if(e.key === 'Enter') {
                    e.preventDefault();
                    const pane = input.closest('.tab-pane');
                    const btn = pane?.querySelector('button[type="button"]');
                    btn?.click();
                }
            });
        });
    }

    // ===== INITIALIZATION =====
    function init() {
        initSalary();
        initAverage();
        initCurrency();
        initRectangle();
        initDigitSum();
        initEnterKey();
        
        console.log('✅ DOM Exercises loaded successfully!');
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();