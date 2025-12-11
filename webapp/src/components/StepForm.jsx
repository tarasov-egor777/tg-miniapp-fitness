import React, { useState, useEffect } from 'react';
import { tg, showAlert } from '../telegram';
import './StepForm.css';

export default function StepForm({ onSubmit }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    sex: 'Мужчина',
    height_cm: 180,
    weight_kg: 75,
    age: 30,
    activity_level: 'Сидячая работа',
    training_per_week: 3,
    goal: 'Похудеть',
    grains: [],
    allergies: [],
    dietary_restrictions: [],
    cooking_frequency: 'Каждый день',
    name: '',
    email: '',
    phone: ''
  });

  const totalSteps = 5;

  useEffect(() => {
    if (tg && tg.initDataUnsafe?.user) {
      const user = tg.initDataUnsafe.user;
      setForm(prev => ({
        ...prev,
        name: user.first_name || '',
        email: ''
      }));
    }
  }, []);

  function next() {
    if (step === 1) {
      if (!form.height_cm || form.height_cm < 100 || form.height_cm > 250) {
        showAlert('Пожалуйста, укажите корректный рост (100-250 см)');
        return;
      }
      if (!form.weight_kg || form.weight_kg < 30 || form.weight_kg > 300) {
        showAlert('Пожалуйста, укажите корректный вес (30-300 кг)');
        return;
      }
      if (!form.age || form.age < 10 || form.age > 120) {
        showAlert('Пожалуйста, укажите корректный возраст');
        return;
      }
    }
    
    if (step === 2) {
      if (form.grains.length < 2) {
        showAlert('Выберите минимум 2 крупы для разнообразия рациона');
        return;
      }
    }

    if (step === 4) {
      if (!form.name || form.name.trim().length < 2) {
        showAlert('Пожалуйста, укажите ваше имя');
        return;
      }
      if (!form.email || !form.email.includes('@')) {
        showAlert('Пожалуйста, укажите корректный email');
        return;
      }
    }

    setStep(s => Math.min(totalSteps, s + 1));
  }

  function prev() {
    setStep(s => Math.max(1, s - 1));
  }

  function update(key, value) {
    setForm(f => ({ ...f, [key]: value }));
  }

  function toggleArray(key, value) {
    setForm(f => {
      const arr = f[key] || [];
      const index = arr.indexOf(value);
      if (index > -1) {
        return { ...f, [key]: arr.filter(item => item !== value) };
      } else {
        return { ...f, [key]: [...arr, value] };
      }
    });
  }

  function handleSubmit() {
    onSubmit(form);
  }

  const progress = (step / totalSteps) * 100;

  return (
    <div className="step-form">
      {/* Красивый прогресс-бар */}
      <div className="progress-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="progress-text">Шаг {step} из {totalSteps}</div>
      </div>

      <div className="step-content">
        {/* Шаг 1: Основные данные */}
        {step === 1 && (
          <div className="step">
            <div className="step-header">
              <div className="step-icon">👤</div>
              <h2>Основные данные</h2>
              <p className="step-description">Укажите ваши физические параметры для точного расчета</p>
            </div>
            
            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">⚧️</span>
                Пол
              </label>
              <div className="radio-group">
                <label className="radio-option">
                  <input 
                    type="radio" 
                    name="sex" 
                    value="Мужчина" 
                    checked={form.sex === 'Мужчина'}
                    onChange={e => update('sex', e.target.value)}
                  />
                  <span className="radio-custom"></span>
                  <span className="radio-text">Мужчина</span>
                </label>
                <label className="radio-option">
                  <input 
                    type="radio" 
                    name="sex" 
                    value="Женщина"
                    checked={form.sex === 'Женщина'}
                    onChange={e => update('sex', e.target.value)}
                  />
                  <span className="radio-custom"></span>
                  <span className="radio-text">Женщина</span>
                </label>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">📏</span>
                  Рост (см)
                </label>
                <input 
                  type="number" 
                  min="100" 
                  max="250"
                  className="form-input"
                  value={form.height_cm} 
                  onChange={e => update('height_cm', +e.target.value)} 
                  placeholder="180"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">⚖️</span>
                  Вес (кг)
                </label>
                <input 
                  type="number" 
                  min="30" 
                  max="300"
                  className="form-input"
                  value={form.weight_kg} 
                  onChange={e => update('weight_kg', +e.target.value)} 
                  placeholder="75"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">🎂</span>
                Возраст
              </label>
              <input 
                type="number" 
                min="10" 
                max="120"
                className="form-input"
                value={form.age} 
                onChange={e => update('age', +e.target.value)} 
                placeholder="30"
              />
            </div>
          </div>
        )}

        {/* Шаг 2: Цель и предпочтения */}
        {step === 2 && (
          <div className="step">
            <div className="step-header">
              <div className="step-icon">🎯</div>
              <h2>Цель и активность</h2>
              <p className="step-description">Что вы хотите достичь и как часто тренируетесь?</p>
            </div>
            
            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">🎯</span>
                Ваша цель
              </label>
              <div className="goal-cards">
                {[
                  { value: 'Похудеть', icon: '🔥', desc: 'Сбросить лишний вес' },
                  { value: 'Набрать массу', icon: '💪', desc: 'Набрать мышечную массу' },
                  { value: 'Поддержание веса', icon: '⚖️', desc: 'Сохранить текущий вес' },
                  { value: 'Сушка', icon: '✂️', desc: 'Снизить процент жира' }
                ].map(goal => (
                  <label 
                    key={goal.value} 
                    className={`goal-card ${form.goal === goal.value ? 'active' : ''}`}
                    onClick={() => update('goal', goal.value)}
                  >
                    <div className="goal-icon">{goal.icon}</div>
                    <div className="goal-title">{goal.value}</div>
                    <div className="goal-desc">{goal.desc}</div>
                    <input 
                      type="radio" 
                      name="goal" 
                      value={goal.value}
                      checked={form.goal === goal.value}
                      onChange={() => {}}
                      style={{ display: 'none' }}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">🏃</span>
                Уровень активности
              </label>
              <select 
                className="form-select"
                value={form.activity_level} 
                onChange={e => update('activity_level', e.target.value)}
              >
                <option value="Сидячая работа">Сидячая работа</option>
                <option value="Небольшая активность">Небольшая активность (1-3 тренировки/нед)</option>
                <option value="Умеренная">Умеренная активность (3-5 тренировок/нед)</option>
                <option value="Высокая">Высокая активность (6-7 тренировок/нед)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">📅</span>
                Тренировок в неделю
              </label>
              <div className="slider-container">
                <input 
                  type="range" 
                  min="0" 
                  max="14"
                  className="form-slider"
                  value={form.training_per_week} 
                  onChange={e => update('training_per_week', +e.target.value)} 
                />
                <div className="slider-value">{form.training_per_week} тренировок</div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">🌾</span>
                Крупы (выберите минимум 2)
              </label>
              <div className="checkbox-grid">
                {['Гречка', 'Рис белый', 'Рис бурый', 'Овсянка', 'Пшенка', 'Булгур', 'Киноа'].map(grain => (
                  <label key={grain} className={`checkbox-card ${form.grains.includes(grain) ? 'checked' : ''}`}>
                    <input 
                      type="checkbox" 
                      checked={form.grains.includes(grain)} 
                      onChange={() => toggleArray('grains', grain)} 
                    />
                    <span className="checkbox-custom"></span>
                    <span className="checkbox-text">{grain}</span>
                  </label>
                ))}
              </div>
              {form.grains.length > 0 && (
                <div className="selection-hint">✓ Выбрано: {form.grains.length}</div>
              )}
            </div>
          </div>
        )}

        {/* Шаг 3: Аллергии и ограничения */}
        {step === 3 && (
          <div className="step">
            <div className="step-header">
              <div className="step-icon">⚠️</div>
              <h2>Аллергии и ограничения</h2>
              <p className="step-description">Укажите продукты, которые нужно исключить из рациона</p>
            </div>
            
            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">🚫</span>
                Аллергии
              </label>
              <div className="checkbox-grid">
                {['Молочные продукты', 'Яйца', 'Орехи', 'Рыба', 'Морепродукты', 'Глютен', 'Соя'].map(item => (
                  <label key={item} className={`checkbox-card ${form.allergies.includes(item) ? 'checked' : ''}`}>
                    <input 
                      type="checkbox" 
                      checked={form.allergies.includes(item)} 
                      onChange={() => toggleArray('allergies', item)} 
                    />
                    <span className="checkbox-custom"></span>
                    <span className="checkbox-text">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">🥗</span>
                Диетические ограничения
              </label>
              <div className="checkbox-grid">
                {['Вегетарианство', 'Веганство', 'Кето', 'Палео', 'Без сахара'].map(item => (
                  <label key={item} className={`checkbox-card ${form.dietary_restrictions.includes(item) ? 'checked' : ''}`}>
                    <input 
                      type="checkbox" 
                      checked={form.dietary_restrictions.includes(item)} 
                      onChange={() => toggleArray('dietary_restrictions', item)} 
                    />
                    <span className="checkbox-custom"></span>
                    <span className="checkbox-text">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">👨‍🍳</span>
                Как часто готовите?
              </label>
              <div className="radio-group-vertical">
                {[
                  { value: 'Каждый день', icon: '🔥' },
                  { value: 'Через день', icon: '📅' },
                  { value: '2-3 раза в неделю', icon: '📆' },
                  { value: 'Минимум готовки', icon: '⚡' }
                ].map(option => (
                  <label key={option.value} className={`radio-option-large ${form.cooking_frequency === option.value ? 'active' : ''}`}>
                    <input 
                      type="radio" 
                      name="cooking_frequency"
                      value={option.value}
                      checked={form.cooking_frequency === option.value}
                      onChange={e => update('cooking_frequency', e.target.value)}
                    />
                    <span className="radio-icon">{option.icon}</span>
                    <span className="radio-text">{option.value}</span>
                    <span className="radio-check">✓</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Шаг 4: Контакты */}
        {step === 4 && (
          <div className="step">
            <div className="step-header">
              <div className="step-icon">📧</div>
              <h2>Контакты</h2>
              <p className="step-description">Как с вами связаться для отправки плана?</p>
            </div>
            
            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">👤</span>
                Имя <span className="required">*</span>
              </label>
              <input 
                type="text" 
                className="form-input"
                value={form.name} 
                onChange={e => update('name', e.target.value)} 
                placeholder="Ваше имя"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">📮</span>
                Email <span className="required">*</span>
              </label>
              <input 
                type="email" 
                className="form-input"
                value={form.email} 
                onChange={e => update('email', e.target.value)} 
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">📱</span>
                Телефон (опционально)
              </label>
              <input 
                type="tel" 
                className="form-input"
                value={form.phone} 
                onChange={e => update('phone', e.target.value)} 
                placeholder="+7 (999) 123-45-67"
              />
            </div>
          </div>
        )}

        {/* Шаг 5: Подтверждение */}
        {step === 5 && (
          <div className="step">
            <div className="step-header">
              <div className="step-icon">✅</div>
              <h2>Проверьте данные</h2>
              <p className="step-description">Убедитесь, что все данные указаны верно</p>
            </div>
            
            <div className="summary-card">
              <div className="summary-section">
                <div className="summary-label">👤 Основные данные</div>
                <div className="summary-value">{form.sex}, {form.height_cm} см, {form.weight_kg} кг, {form.age} лет</div>
              </div>
              
              <div className="summary-section">
                <div className="summary-label">🎯 Цель</div>
                <div className="summary-value">{form.goal}</div>
              </div>
              
              <div className="summary-section">
                <div className="summary-label">🏃 Активность</div>
                <div className="summary-value">{form.activity_level} ({form.training_per_week} тренировок/нед)</div>
              </div>
              
              <div className="summary-section">
                <div className="summary-label">🌾 Крупы</div>
                <div className="summary-value">{form.grains.join(', ') || 'Не выбрано'}</div>
              </div>
              
              {form.allergies.length > 0 && (
                <div className="summary-section">
                  <div className="summary-label">🚫 Аллергии</div>
                  <div className="summary-value">{form.allergies.join(', ')}</div>
                </div>
              )}
              
              <div className="summary-section">
                <div className="summary-label">📧 Контакты</div>
                <div className="summary-value">{form.name}, {form.email}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="step-actions">
        {step > 1 && (
          <button className="btn-secondary" onClick={prev}>
            ← Назад
          </button>
        )}
        {step < totalSteps ? (
          <button className="btn-primary" onClick={next}>
            Далее →
          </button>
        ) : (
          <button className="btn-primary btn-submit" onClick={handleSubmit}>
            ✨ Отправить анкету
          </button>
        )}
      </div>
    </div>
  );
}
