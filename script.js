      (function () {
        'use strict';

        const STORAGE_KEY = 'gustometric_recipe_lab_v3';

        const formFieldIds = [
          'dish-name',
          'orig-servings',
          'dest-servings',
          'ing-name-1',
          'ing-qty-1',
          'ing-name-2',
          'ing-qty-2',
          'ing-name-3',
          'ing-qty-3'
        ];

        const elements = {
          form: document.getElementById('recipe-form'),
          dishName: document.getElementById('dish-name'),
          origServings: document.getElementById('orig-servings'),
          destServings: document.getElementById('dest-servings'),

          ingName1: document.getElementById('ing-name-1'),
          ingQty1: document.getElementById('ing-qty-1'),
          ingName2: document.getElementById('ing-name-2'),
          ingQty2: document.getElementById('ing-qty-2'),
          ingName3: document.getElementById('ing-name-3'),
          ingQty3: document.getElementById('ing-qty-3'),

          servingSlider: document.getElementById('serving-slider'),
          liveMultiplierBadge: document.getElementById('live-multiplier-badge'),

          btnScale: document.getElementById('btn-scale'),
          btnClear: document.getElementById('btn-clear'),
          btnCopy: document.getElementById('btn-copy-recipe'),
          copyStatus: document.getElementById('copy-status'),

          presetPancakes: document.getElementById('preset-pancakes'),
          presetLemonade: document.getElementById('preset-lemonade'),
          presetSoup: document.getElementById('preset-soup'),

          globalAlert: document.getElementById('global-alert'),
          globalAlertText: document.getElementById('global-alert-text'),
          emptyState: document.getElementById('empty-state'),
          resultsCard: document.getElementById('results-card'),

          resDishName: document.getElementById('res-dish-name'),
          resServingsCount: document.getElementById('res-servings-count'),
          resScaleFactor: document.getElementById('res-scale-factor'),

          prepProgressText: document.getElementById('prep-progress-text'),
          prepProgressPercent: document.getElementById('prep-progress-percent'),
          prepProgressBar: document.getElementById('prep-progress-bar'),

          check1: document.getElementById('prep-check-1'),
          check2: document.getElementById('prep-check-2'),
          check3: document.getElementById('prep-check-3'),

          card1: document.getElementById('transform-card-1'),
          card2: document.getElementById('transform-card-2'),
          card3: document.getElementById('transform-card-3'),

          resName1: document.getElementById('res-name-1'),
          resOrigQty1: document.getElementById('res-orig-qty-1'),
          resQty1: document.getElementById('res-qty-1'),
          resFraction1: document.getElementById('res-fraction-1'),
          resDiffPill1: document.getElementById('res-diff-pill-1'),
          resBar1: document.getElementById('res-bar-1'),

          resName2: document.getElementById('res-name-2'),
          resOrigQty2: document.getElementById('res-orig-qty-2'),
          resQty2: document.getElementById('res-qty-2'),
          resFraction2: document.getElementById('res-fraction-2'),
          resDiffPill2: document.getElementById('res-diff-pill-2'),
          resBar2: document.getElementById('res-bar-2'),

          resName3: document.getElementById('res-name-3'),
          resOrigQty3: document.getElementById('res-orig-qty-3'),
          resQty3: document.getElementById('res-qty-3'),
          resFraction3: document.getElementById('res-fraction-3'),
          resDiffPill3: document.getElementById('res-diff-pill-3'),
          resBar3: document.getElementById('res-bar-3'),

          // Nutrition Elements
          nutriModeServing: document.getElementById('nutri-mode-serving'),
          nutriModeBatch: document.getElementById('nutri-mode-batch'),
          nutriBatchServings: document.getElementById('nutri-batch-servings'),
          nutriValCal: document.getElementById('nutri-val-cal'),
          nutriValCarbs: document.getElementById('nutri-val-carbs'),
          nutriValProtein: document.getElementById('nutri-val-protein'),
          nutriValFat: document.getElementById('nutri-val-fat'),

          nutriSubCalDv: document.getElementById('nutri-sub-cal-dv'),
          nutriSubCarbsDv: document.getElementById('nutri-sub-carbs-dv'),
          nutriSubProteinDv: document.getElementById('nutri-sub-protein-dv'),
          nutriSubFatDv: document.getElementById('nutri-sub-fat-dv'),

          microValFiber: document.getElementById('micro-val-fiber'),
          microDvFiber: document.getElementById('micro-dv-fiber'),
          microValSugar: document.getElementById('micro-val-sugar'),
          microDvSugar: document.getElementById('micro-dv-sugar'),
          microValSodium: document.getElementById('micro-val-sodium'),
          microDvSodium: document.getElementById('micro-dv-sodium'),
          microValSatfat: document.getElementById('micro-val-satfat'),
          microDvSatfat: document.getElementById('micro-dv-satfat'),

          dietaryTagsContainer: document.getElementById('dietary-tags-container'),
          macroRatioText: document.getElementById('macro-ratio-text'),
          macroBarCarbs: document.getElementById('macro-bar-carbs'),
          macroBarProtein: document.getElementById('macro-bar-protein'),
          macroBarFat: document.getElementById('macro-bar-fat'),
          ingNutriTbody: document.getElementById('ing-nutri-tbody'),

          // Hero interactive simulator
          demoFactorDisplay: document.getElementById('demo-factor-display'),
          demoServingsText: document.getElementById('demo-servings-text'),
          demoIng1: document.getElementById('demo-ing-1'),
          demoIng2: document.getElementById('demo-ing-2'),
          demoIng3: document.getElementById('demo-ing-3'),
          btnHeroCta: document.getElementById('btn-hero-cta')
        };

        // Nutrition state storage
        let currentNutritionData = null;
        let nutritionMode = 'serving'; // 'serving' or 'batch'

        /* --- NUMBER FORMATTING & SMART KITCHEN FRACTIONS --- */
        function formatQuantity(num) {
          if (!Number.isFinite(num)) {
            return '';
          }
          if (Number.isInteger(num)) {
            return num.toString();
          }
          const fixed = num.toFixed(4);
          const parsed = parseFloat(fixed);
          return parsed.toString();
        }

        function formatKitchenFraction(num) {
          if (!Number.isFinite(num)) return '';
          if (num === 0) return '0';
          if (Number.isInteger(num)) return num.toString();

          const whole = Math.floor(num);
          const frac = num - whole;
          const tolerance = 0.035;

          const fractions = [
            { val: 0.125, str: '⅛' },
            { val: 0.1667, str: '⅙' },
            { val: 0.25, str: '¼' },
            { val: 0.3333, str: '⅓' },
            { val: 0.375, str: '⅜' },
            { val: 0.5, str: '½' },
            { val: 0.625, str: '⅝' },
            { val: 0.6667, str: '⅔' },
            { val: 0.75, str: '¾' },
            { val: 0.8333, str: '⅚' },
            { val: 0.875, str: '⅞' }
          ];

          for (let i = 0; i < fractions.length; i++) {
            if (Math.abs(frac - fractions[i].val) < tolerance) {
              return whole > 0 ? whole + ' ' + fractions[i].str : fractions[i].str;
            }
          }

          return formatQuantity(num);
        }

        /* --- EXTENSIVE CULINARY NUTRITIONAL ESTIMATION ENGINE --- */
        // Comprehensive culinary nutrient reference database (per typical culinary unit / base unit)
        function getIngredientNutrition(name, qty) {
          const lower = name.toLowerCase();

          // Baseline defaults
          let cal = 80;
          let p = 2;
          let c = 15;
          let f = 1;
          let fib = 1;
          let sug = 2;
          let sod = 20;
          let sat = 0.2;
          let isPlant = true;
          let hasDairy = false;

          // Dictionary of common culinary terms
          if (lower.includes('flour') || lower.includes('wheat')) {
            cal = 455; p = 12.9; c = 95.4; f = 1.2; fib = 3.4; sug = 0.4; sod = 2; sat = 0.2;
          } else if (lower.includes('oat') || lower.includes('oatmeal')) {
            cal = 307; p = 10.7; c = 54.8; f = 5.3; fib = 8.2; sug = 1.0; sod = 4; sat = 0.9;
          } else if (lower.includes('rice')) {
            cal = 205; p = 4.3; c = 44.5; f = 0.4; fib = 0.6; sug = 0.1; sod = 2; sat = 0.1;
          } else if (lower.includes('sugar') || lower.includes('cane')) {
            if (lower.includes('tbsp')) {
              cal = 48; p = 0; c = 12.5; f = 0; fib = 0; sug = 12.5; sod = 0; sat = 0;
            } else if (lower.includes('tsp')) {
              cal = 16; p = 0; c = 4.2; f = 0; fib = 0; sug = 4.2; sod = 0; sat = 0;
            } else {
              cal = 774; p = 0; c = 200; f = 0; fib = 0; sug = 200; sod = 2; sat = 0;
            }
          } else if (lower.includes('honey') || lower.includes('syrup')) {
            cal = 64; p = 0.1; c = 17.3; f = 0; fib = 0; sug = 17.2; sod = 1; sat = 0;
          } else if (lower.includes('milk')) {
            hasDairy = !lower.includes('oat') && !lower.includes('almond') && !lower.includes('soy');
            isPlant = !hasDairy;
            cal = 149; p = 7.7; c = 11.7; f = 7.9; fib = 0; sug = 12.3; sod = 105; sat = 4.6;
          } else if (lower.includes('butter')) {
            hasDairy = true; isPlant = false;
            if (lower.includes('tbsp')) {
              cal = 102; p = 0.1; c = 0; f = 11.5; fib = 0; sug = 0; sod = 90; sat = 7.3;
            } else {
              cal = 810; p = 0.9; c = 0.1; f = 92; fib = 0; sug = 0.1; sod = 720; sat = 58;
            }
          } else if (lower.includes('oil') || lower.includes('olive')) {
            cal = 119; p = 0; c = 0; f = 13.5; fib = 0; sug = 0; sod = 0; sat = 1.9;
          } else if (lower.includes('egg')) {
            isPlant = false;
            cal = 72; p = 6.3; c = 0.4; f = 4.8; fib = 0; sug = 0.2; sod = 71; sat = 1.6;
          } else if (lower.includes('lemon') || lower.includes('lime')) {
            cal = 54; p = 0.9; c = 16.8; f = 0.6; fib = 0.7; sug = 6.2; sod = 2; sat = 0.1;
          } else if (lower.includes('water')) {
            cal = 0; p = 0; c = 0; f = 0; fib = 0; sug = 0; sod = 5; sat = 0;
          } else if (lower.includes('broth') || lower.includes('stock')) {
            cal = 15; p = 1.2; c = 2.4; f = 0.2; fib = 0.4; sug = 1.2; sod = 480; sat = 0.1;
          } else if (lower.includes('carrot')) {
            cal = 52; p = 1.2; c = 12.3; f = 0.3; fib = 3.6; sug = 6.1; sod = 88; sat = 0.05;
          } else if (lower.includes('celery')) {
            cal = 16; p = 0.7; c = 3.0; f = 0.2; fib = 1.6; sug = 1.3; sod = 80; sat = 0.04;
          } else if (lower.includes('onion') || lower.includes('shallot')) {
            cal = 44; p = 1.2; c = 10.1; f = 0.1; fib = 1.9; sug = 4.7; sod = 4; sat = 0.02;
          } else if (lower.includes('garlic')) {
            cal = 15; p = 0.6; c = 3.3; f = 0.1; fib = 0.2; sug = 0.1; sod = 2; sat = 0.02;
          } else if (lower.includes('tomato')) {
            cal = 32; p = 1.6; c = 7.0; f = 0.4; fib = 2.2; sug = 4.7; sod = 9; sat = 0.05;
          } else if (lower.includes('cheese') || lower.includes('cheddar') || lower.includes('parmesan')) {
            hasDairy = true; isPlant = false;
            cal = 113; p = 7.0; c = 0.4; f = 9.3; fib = 0; sug = 0.1; sod = 174; sat = 5.9;
          } else if (lower.includes('chicken') || lower.includes('turkey')) {
            isPlant = false;
            cal = 165; p = 31.0; c = 0; f = 3.6; fib = 0; sug = 0; sod = 74; sat = 1.0;
          } else if (lower.includes('beef') || lower.includes('pork') || lower.includes('steak')) {
            isPlant = false;
            cal = 250; p = 26.0; c = 0; f = 15.0; fib = 0; sug = 0; sod = 72; sat = 6.0;
          } else if (lower.includes('fish') || lower.includes('salmon') || lower.includes('tuna')) {
            isPlant = false;
            cal = 180; p = 25.0; c = 0; f = 8.0; fib = 0; sug = 0; sod = 60; sat = 1.5;
          } else if (lower.includes('chocolate') || lower.includes('cocoa')) {
            cal = 135; p = 2.2; c = 17.0; f = 8.0; fib = 2.0; sug = 14.0; sod = 12; sat = 4.8;
          } else if (lower.includes('salt')) {
            cal = 0; p = 0; c = 0; f = 0; fib = 0; sug = 0; sod = 2300; sat = 0;
          }

          return {
            name: name,
            qty: qty,
            cal: qty * cal,
            p: qty * p,
            c: qty * c,
            f: qty * f,
            fib: qty * fib,
            sug: qty * sug,
            sod: qty * sod,
            sat: qty * sat,
            isPlant: isPlant,
            hasDairy: hasDairy
          };
        }

        function calculateNutrition(ingredients, destServings) {
          let totalCal = 0;
          let totalProtein = 0;
          let totalCarbs = 0;
          let totalFat = 0;
          let totalFiber = 0;
          let totalSugar = 0;
          let totalSodium = 0;
          let totalSatFat = 0;
          let hasDairyOverall = false;
          let allPlantOverall = true;

          const itemContributions = [];

          ingredients.forEach(item => {
            const nut = getIngredientNutrition(item.name, item.scaled);
            totalCal += nut.cal;
            totalProtein += nut.p;
            totalCarbs += nut.c;
            totalFat += nut.f;
            totalFiber += nut.fib;
            totalSugar += nut.sug;
            totalSodium += nut.sod;
            totalSatFat += nut.sat;

            if (nut.hasDairy) hasDairyOverall = true;
            if (!nut.isPlant) allPlantOverall = false;

            itemContributions.push({
              name: item.name,
              qty: item.scaled,
              cal: Math.round(nut.cal),
              carbs: Math.round(nut.c * 10) / 10,
              protein: Math.round(nut.p * 10) / 10,
              fat: Math.round(nut.f * 10) / 10
            });
          });

          const servings = Math.max(0.001, destServings);

          // Daily reference values (2,000 kcal diet)
          // Calories: 2000, Carbs: 275g, Protein: 50g, Fat: 78g, Fiber: 28g, Sugars: 50g, Sodium: 2300mg, SatFat: 20g
          const perSrvCal = Math.round(totalCal / servings);
          const perSrvCarbs = Math.round((totalCarbs / servings) * 10) / 10;
          const perSrvProtein = Math.round((totalProtein / servings) * 10) / 10;
          const perSrvFat = Math.round((totalFat / servings) * 10) / 10;
          const perSrvFiber = Math.round((totalFiber / servings) * 10) / 10;
          const perSrvSugar = Math.round((totalSugar / servings) * 10) / 10;
          const perSrvSodium = Math.round(totalSodium / servings);
          const perSrvSatFat = Math.round((totalSatFat / servings) * 10) / 10;

          // Dietary tags synthesis
          const dietaryTags = [];
          if (allPlantOverall) dietaryTags.push({ label: '🌱 100% Plant-Based', type: 'plant' });
          if (!hasDairyOverall) dietaryTags.push({ label: '🥛 Dairy-Free', type: 'dairy-free' });
          if (perSrvProtein >= 10) dietaryTags.push({ label: '💪 Protein Source', type: 'protein' });
          if (perSrvFiber >= 3) dietaryTags.push({ label: '🌾 Fiber Rich', type: 'fiber' });
          if (perSrvCal < 150) dietaryTags.push({ label: '✨ Light Portion (<150 kcal)', type: 'light' });
          if (perSrvSodium < 140) dietaryTags.push({ label: '🌿 Low Sodium', type: 'sodium' });

          if (dietaryTags.length === 0) {
            dietaryTags.push({ label: '🍽️ Culinary Balanced', type: 'balanced' });
          }

          return {
            destServings: destServings,
            itemContributions: itemContributions,
            dietaryTags: dietaryTags,
            total: {
              cal: Math.round(totalCal),
              protein: Math.round(totalProtein * 10) / 10,
              carbs: Math.round(totalCarbs * 10) / 10,
              fat: Math.round(totalFat * 10) / 10,
              fiber: Math.round(totalFiber * 10) / 10,
              sugar: Math.round(totalSugar * 10) / 10,
              sodium: Math.round(totalSodium),
              satFat: Math.round(totalSatFat * 10) / 10,
              dvCal: Math.round((totalCal / 2000) * 100),
              dvCarbs: Math.round((totalCarbs / 275) * 100),
              dvProtein: Math.round((totalProtein / 50) * 100),
              dvFat: Math.round((totalFat / 78) * 100),
              dvFiber: Math.round((totalFiber / 28) * 100),
              dvSugar: Math.round((totalSugar / 50) * 100),
              dvSodium: Math.round((totalSodium / 2300) * 100),
              dvSatFat: Math.round((totalSatFat / 20) * 100)
            },
            perServing: {
              cal: perSrvCal,
              protein: perSrvProtein,
              carbs: perSrvCarbs,
              fat: perSrvFat,
              fiber: perSrvFiber,
              sugar: perSrvSugar,
              sodium: perSrvSodium,
              satFat: perSrvSatFat,
              dvCal: Math.round((perSrvCal / 2000) * 100),
              dvCarbs: Math.round((perSrvCarbs / 275) * 100),
              dvProtein: Math.round((perSrvProtein / 50) * 100),
              dvFat: Math.round((perSrvFat / 78) * 100),
              dvFiber: Math.round((perSrvFiber / 28) * 100),
              dvSugar: Math.round((perSrvSugar / 50) * 100),
              dvSodium: Math.round((perSrvSodium / 2300) * 100),
              dvSatFat: Math.round((perSrvSatFat / 20) * 100)
            }
          };
        }

        function renderNutritionDisplay() {
          if (!currentNutritionData) return;

          const data = nutritionMode === 'serving' ? currentNutritionData.perServing : currentNutritionData.total;
          elements.nutriBatchServings.textContent = formatQuantity(currentNutritionData.destServings);

          elements.nutriValCal.innerHTML = data.cal + ' <small>kcal</small>';
          elements.nutriValCarbs.innerHTML = data.carbs + ' <small>g</small>';
          elements.nutriValProtein.innerHTML = data.protein + ' <small>g</small>';
          elements.nutriValFat.innerHTML = data.fat + ' <small>g</small>';

          elements.nutriSubCalDv.textContent = '% DV: ' + data.dvCal + '%';
          elements.nutriSubCarbsDv.textContent = '% DV: ' + data.dvCarbs + '%';
          elements.nutriSubProteinDv.textContent = '% DV: ' + data.dvProtein + '%';
          elements.nutriSubFatDv.textContent = '% DV: ' + data.dvFat + '%';

          elements.microValFiber.textContent = data.fiber + ' g';
          elements.microDvFiber.textContent = data.dvFiber + '% DV';

          elements.microValSugar.textContent = data.sugar + ' g';
          elements.microDvSugar.textContent = data.dvSugar + '% DV';

          elements.microValSodium.textContent = data.sodium + ' mg';
          elements.microDvSodium.textContent = data.dvSodium + '% DV';

          elements.microValSatfat.textContent = data.satFat + ' g';
          elements.microDvSatfat.textContent = data.dvSatFat + '% DV';

          // Dietary tags
          elements.dietaryTagsContainer.innerHTML = '';
          currentNutritionData.dietaryTags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'dietary-tag-chip';
            span.textContent = tag.label;
            elements.dietaryTagsContainer.appendChild(span);
          });

          // Calculate caloric percentage from macros:
          // Carbs: 4 kcal/g, Protein: 4 kcal/g, Fat: 9 kcal/g
          const carbCal = data.carbs * 4;
          const protCal = data.protein * 4;
          const fatCal = data.fat * 9;
          const macroTotalCal = Math.max(1, carbCal + protCal + fatCal);

          const carbPct = Math.round((carbCal / macroTotalCal) * 100);
          const protPct = Math.round((protCal / macroTotalCal) * 100);
          const fatPct = Math.max(0, 100 - carbPct - protPct);

          elements.macroBarCarbs.style.width = carbPct + '%';
          elements.macroBarProtein.style.width = protPct + '%';
          elements.macroBarFat.style.width = fatPct + '%';

          elements.macroRatioText.textContent = 'Carbs ' + carbPct + '% &bull; Protein ' + protPct + '% &bull; Fats ' + fatPct + '%';

          // Ingredient Contribution Table
          elements.ingNutriTbody.innerHTML = '';
          currentNutritionData.itemContributions.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td><strong>${escapeHtml(item.name)}</strong></td>
              <td>${formatQuantity(item.qty)}</td>
              <td>${item.cal} kcal</td>
              <td>${item.carbs}g</td>
              <td>${item.protein}g</td>
              <td>${item.fat}g</td>
            `;
            elements.ingNutriTbody.appendChild(tr);
          });
        }

        function escapeHtml(str) {
          const div = document.createElement('div');
          div.textContent = str;
          return div.innerHTML;
        }

        /* --- NOTIFICATIONS & FIELD ERRORS --- */
        function showGlobalError(message) {
          elements.globalAlertText.textContent = message;
          elements.globalAlert.classList.add('active');
          elements.globalAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        function clearGlobalError() {
          elements.globalAlertText.textContent = '';
          elements.globalAlert.classList.remove('active');
        }

        function setFieldError(fieldId, errorMsg) {
          const inputEl = document.getElementById(fieldId);
          const errorEl = document.getElementById('err-' + fieldId);
          if (inputEl) {
            inputEl.classList.add('is-invalid');
            inputEl.setAttribute('aria-invalid', 'true');
          }
          if (errorEl) {
            errorEl.textContent = errorMsg;
          }
        }

        function clearFieldError(fieldId) {
          const inputEl = document.getElementById(fieldId);
          const errorEl = document.getElementById('err-' + fieldId);
          if (inputEl) {
            inputEl.classList.remove('is-invalid');
            inputEl.removeAttribute('aria-invalid');
          }
          if (errorEl) {
            errorEl.textContent = '';
          }
        }

        function clearAllErrors() {
          clearGlobalError();
          formFieldIds.forEach(id => clearFieldError(id));
        }

        /* --- LIVE MULTIPLIER & PORTION DIAL UPDATE --- */
        function updateLiveMultiplierDisplay() {
          const origStr = elements.origServings.value.trim();
          const destStr = elements.destServings.value.trim();

          const origNum = origStr === '' ? NaN : Number(origStr);
          const destNum = destStr === '' ? NaN : Number(destStr);

          if (Number.isFinite(origNum) && origNum > 0 && Number.isFinite(destNum) && destNum > 0) {
            const ratio = destNum / origNum;
            elements.liveMultiplierBadge.textContent = formatQuantity(ratio) + '× Multiplier';
            if (destNum >= 1 && destNum <= 24) {
              elements.servingSlider.value = destNum;
            }
          } else {
            elements.liveMultiplierBadge.textContent = '1.00× Multiplier';
          }
        }

        /* --- HERO INTERACTIVE DEMO SIMULATOR --- */
        function setHeroDemoServings(target) {
          const base = 4;
          const factor = target / base;

          elements.demoFactorDisplay.textContent = formatQuantity(factor) + '×';
          elements.demoServingsText.textContent = target + ' Servings';

          const ing1Val = 2 * factor;
          const ing2Val = 1.5 * factor;
          const ing3Val = 4 * factor;

          elements.demoIng1.textContent = formatKitchenFraction(ing1Val) + ' cups';
          elements.demoIng2.textContent = formatKitchenFraction(ing2Val) + ' cups';
          elements.demoIng3.textContent = formatKitchenFraction(ing3Val) + ' tbsp';
        }

        /* --- STRICT VALIDATION --- */
        function validateInputs() {
          let isValid = true;
          clearAllErrors();

          const dishVal = elements.dishName.value;
          if (!dishVal || dishVal.trim() === '') {
            setFieldError('dish-name', 'Please enter a dish name.');
            isValid = false;
          }

          const origStr = elements.origServings.value.trim();
          if (origStr === '') {
            setFieldError('orig-servings', 'Original servings is required.');
            isValid = false;
          } else {
            const origNum = Number(origStr);
            if (!Number.isFinite(origNum) || isNaN(origNum)) {
              setFieldError('orig-servings', 'Enter a valid numeric serving count.');
              isValid = false;
            } else if (origNum <= 0) {
              setFieldError('orig-servings', 'Original servings must be greater than 0.');
              isValid = false;
            }
          }

          const destStr = elements.destServings.value.trim();
          if (destStr === '') {
            setFieldError('dest-servings', 'Desired servings is required.');
            isValid = false;
          } else {
            const destNum = Number(destStr);
            if (!Number.isFinite(destNum) || isNaN(destNum)) {
              setFieldError('dest-servings', 'Enter a valid numeric serving count.');
              isValid = false;
            } else if (destNum <= 0) {
              setFieldError('dest-servings', 'Desired servings must be greater than 0.');
              isValid = false;
            }
          }

          for (let i = 1; i <= 3; i++) {
            const nameEl = elements['ingName' + i];
            const qtyEl = elements['ingQty' + i];

            const nameStr = nameEl.value.trim();
            if (nameStr === '') {
              setFieldError('ing-name-' + i, 'Ingredient ' + i + ' name is required.');
              isValid = false;
            }

            const qtyStr = qtyEl.value.trim();
            if (qtyStr === '') {
              setFieldError('ing-qty-' + i, 'Quantity is required (enter 0 or more).');
              isValid = false;
            } else {
              const qtyNum = Number(qtyStr);
              if (!Number.isFinite(qtyNum) || isNaN(qtyNum)) {
                setFieldError('ing-qty-' + i, 'Quantity must be a valid number.');
                isValid = false;
              } else if (qtyNum < 0) {
                setFieldError('ing-qty-' + i, 'Quantity cannot be negative.');
                isValid = false;
              }
            }
          }

          return isValid;
        }

        /* --- STALE RESULT SUPPRESSION --- */
        function hideResults() {
          elements.resultsCard.classList.remove('is-visible');
          elements.emptyState.style.display = 'block';
          elements.emptyState.setAttribute('aria-hidden', 'false');
          clearGlobalError();
        }

        function showResults() {
          elements.emptyState.style.display = 'none';
          elements.emptyState.setAttribute('aria-hidden', 'true');
          elements.resultsCard.classList.add('is-visible');
          elements.resultsCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        /* --- COOKING PROGRESS / CHECKLIST --- */
        function updatePrepProgress() {
          const checks = [elements.check1.checked, elements.check2.checked, elements.check3.checked];
          const count = checks.filter(Boolean).length;
          const percent = Math.round((count / 3) * 100);

          elements.prepProgressPercent.textContent = percent + '%';
          elements.prepProgressBar.style.width = percent + '%';

          if (count === 3) {
            elements.prepProgressText.textContent = '🎉 All 3 ingredients measured & prepped!';
            elements.prepProgressBar.classList.add('is-all-done');
          } else {
            elements.prepProgressText.textContent = 'Prep Progress: ' + count + ' of 3 ingredients measured';
            elements.prepProgressBar.classList.remove('is-all-done');
          }

          elements.card1.classList.toggle('is-prepped', elements.check1.checked);
          elements.card2.classList.toggle('is-prepped', elements.check2.checked);
          elements.card3.classList.toggle('is-prepped', elements.check3.checked);

          saveState(elements.resultsCard.classList.contains('is-visible'));
        }

        /* --- CORE CALCULATION & TRANSFORMATION LOGIC --- */
        function scaleRecipe() {
          const isValid = validateInputs();

          if (!isValid) {
            hideResults();
            saveState(false);
            return false;
          }

          const origServ = Number(elements.origServings.value.trim());
          const destServ = Number(elements.destServings.value.trim());
          const dish = elements.dishName.value.trim();

          const scaleFactor = destServ / origServ;
          if (!Number.isFinite(scaleFactor) || isNaN(scaleFactor)) {
            showGlobalError('Calculation error: Non-finite scaling factor encountered.');
            hideResults();
            saveState(false);
            return false;
          }

          const ing1 = {
            name: elements.ingName1.value.trim(),
            origQty: Number(elements.ingQty1.value.trim()),
            scaled: 0
          };
          const ing2 = {
            name: elements.ingName2.value.trim(),
            origQty: Number(elements.ingQty2.value.trim()),
            scaled: 0
          };
          const ing3 = {
            name: elements.ingName3.value.trim(),
            origQty: Number(elements.ingQty3.value.trim()),
            scaled: 0
          };

          const ingList = [ing1, ing2, ing3];

          for (let i = 0; i < ingList.length; i++) {
            const scaled = ingList[i].origQty * (destServ / origServ);

            if (!Number.isFinite(scaled) || isNaN(scaled)) {
              showGlobalError('Calculation overflow: Ingredient ' + (i + 1) + ' produced a non-finite quantity.');
              hideResults();
              saveState(false);
              return false;
            }

            ingList[i].scaled = scaled;
          }

          elements.resDishName.textContent = dish;
          elements.resServingsCount.textContent = formatQuantity(destServ);
          elements.resScaleFactor.textContent = formatQuantity(scaleFactor) + '× factor';

          ingList.forEach((ing, idx) => {
            const index = idx + 1;
            const nameEl = elements['resName' + index];
            const origEl = elements['resOrigQty' + index];
            const qtyEl = elements['resQty' + index];
            const fracEl = elements['resFraction' + index];
            const pillEl = elements['resDiffPill' + index];
            const barEl = elements['resBar' + index];

            nameEl.textContent = ing.name;
            origEl.textContent = formatQuantity(ing.origQty);
            qtyEl.textContent = formatQuantity(ing.scaled);
            fracEl.textContent = formatKitchenFraction(ing.scaled);

            const factor = ing.origQty > 0 ? (ing.scaled / ing.origQty) : scaleFactor;
            if (factor > 1.001) {
              const pct = Math.round((factor - 1) * 100);
              pillEl.textContent = '+' + pct + '% (' + formatQuantity(factor) + '×)';
              pillEl.className = 'diff-pill scaled-up';
              barEl.style.width = Math.min(100, Math.round(50 * factor)) + '%';
            } else if (factor < 0.999 && factor > 0) {
              const pct = Math.round((1 - factor) * 100);
              pillEl.textContent = '-' + pct + '% (' + formatQuantity(factor) + '×)';
              pillEl.className = 'diff-pill scaled-down';
              barEl.style.width = Math.max(15, Math.round(50 * factor)) + '%';
            } else {
              pillEl.textContent = '1.0× Base';
              pillEl.className = 'diff-pill neutral';
              barEl.style.width = '50%';
            }
          });

          // Calculate and render comprehensive Nutrition
          currentNutritionData = calculateNutrition(ingList, destServ);
          renderNutritionDisplay();

          showResults();
          updatePrepProgress();
          saveState(true);
          return true;
        }

        /* --- LOCAL STORAGE PERSISTENCE --- */
        function saveState(isCalculated) {
          try {
            const state = {
              version: 3,
              isCalculated: Boolean(isCalculated),
              inputs: {},
              checklist: [
                elements.check1 ? elements.check1.checked : false,
                elements.check2 ? elements.check2.checked : false,
                elements.check3 ? elements.check3.checked : false
              ]
            };

            formFieldIds.forEach(id => {
              const el = document.getElementById(id);
              state.inputs[id] = el ? el.value : '';
            });

            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          } catch (e) {
            console.warn('LocalStorage save failed:', e);
          }
        }

        function loadState() {
          try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;

            const state = JSON.parse(raw);
            if (!state || typeof state !== 'object' || !state.inputs) {
              localStorage.removeItem(STORAGE_KEY);
              return;
            }

            formFieldIds.forEach(id => {
              const el = document.getElementById(id);
              if (el && typeof state.inputs[id] === 'string') {
                el.value = state.inputs[id];
              }
            });

            if (Array.isArray(state.checklist) && state.checklist.length === 3) {
              elements.check1.checked = Boolean(state.checklist[0]);
              elements.check2.checked = Boolean(state.checklist[1]);
              elements.check3.checked = Boolean(state.checklist[2]);
            }

            updateLiveMultiplierDisplay();

            if (state.isCalculated === true) {
              scaleRecipe();
            } else {
              hideResults();
            }
          } catch (e) {
            console.warn('Corrupted localStorage payload, clearing:', e);
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch (_) {}
          }
        }

        /* --- CLEAR / RESET FORM --- */
        function resetForm() {
          formFieldIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
              el.value = '';
            }
          });

          elements.check1.checked = false;
          elements.check2.checked = false;
          elements.check3.checked = false;

          elements.servingSlider.value = 6;
          currentNutritionData = null;
          updateLiveMultiplierDisplay();

          clearAllErrors();
          hideResults();

          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch (_) {}

          elements.dishName.focus();
        }

        /* --- RECIPE PRESETS --- */
        function loadPreset(dish, orig, dest, ing1Name, ing1Qty, ing2Name, ing2Qty, ing3Name, ing3Qty) {
          elements.dishName.value = dish;
          elements.origServings.value = orig;
          elements.destServings.value = dest;

          elements.ingName1.value = ing1Name;
          elements.ingQty1.value = ing1Qty;

          elements.ingName2.value = ing2Name;
          elements.ingQty2.value = ing2Qty;

          elements.ingName3.value = ing3Name;
          elements.ingQty3.value = ing3Qty;

          elements.check1.checked = false;
          elements.check2.checked = false;
          elements.check3.checked = false;

          clearAllErrors();
          updateLiveMultiplierDisplay();
          scaleRecipe();
        }

        /* --- COPY SCALED RECIPE --- */
        function copyScaledRecipe() {
          const dish = elements.resDishName.textContent;
          const servings = elements.resServingsCount.textContent;
          const factor = elements.resScaleFactor.textContent;

          const ing1 = elements.resName1.textContent + ': ' + elements.resFraction1.textContent + ' (' + elements.resQty1.textContent + ')';
          const ing2 = elements.resName2.textContent + ': ' + elements.resFraction2.textContent + ' (' + elements.resQty2.textContent + ')';
          const ing3 = elements.resName3.textContent + ': ' + elements.resFraction3.textContent + ' (' + elements.resQty3.textContent + ')';

          const nutriText = currentNutritionData ? [
            '--- Estimated Nutrition (Per Serving) ---',
            '• Energy: ' + currentNutritionData.perServing.cal + ' kcal (% DV: ' + currentNutritionData.perServing.dvCal + '%)',
            '• Carbs: ' + currentNutritionData.perServing.carbs + 'g',
            '• Protein: ' + currentNutritionData.perServing.protein + 'g',
            '• Total Fats: ' + currentNutritionData.perServing.fat + 'g',
            '• Fiber: ' + currentNutritionData.perServing.fiber + 'g | Sodium: ' + currentNutritionData.perServing.sodium + 'mg'
          ].join('\n') : '';

          const text = [
            'GUSTOMETRIC Scaled Recipe: ' + dish,
            'Yield: ' + servings + ' servings (' + factor + ')',
            '--- Scaled Ingredients ---',
            '• ' + ing1,
            '• ' + ing2,
            '• ' + ing3,
            nutriText
          ].filter(Boolean).join('\n');

          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
              elements.copyStatus.style.display = 'inline-flex';
              setTimeout(() => {
                elements.copyStatus.style.display = 'none';
              }, 2500);
            }).catch(() => fallbackCopy(text));
          } else {
            fallbackCopy(text);
          }
        }

        function fallbackCopy(text) {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          try {
            document.execCommand('copy');
            elements.copyStatus.style.display = 'inline-flex';
            setTimeout(() => {
              elements.copyStatus.style.display = 'none';
            }, 2500);
          } catch (_) {}
          document.body.removeChild(textarea);
        }

        /* --- EVENT LISTENERS --- */
        function initEvents() {
          elements.btnScale.addEventListener('click', scaleRecipe);
          elements.btnClear.addEventListener('click', resetForm);
          elements.btnCopy.addEventListener('click', copyScaledRecipe);

          // Nutrition toggle buttons
          elements.nutriModeServing.addEventListener('click', () => {
            nutritionMode = 'serving';
            elements.nutriModeServing.classList.add('active');
            elements.nutriModeBatch.classList.remove('active');
            elements.nutriModeServing.setAttribute('aria-selected', 'true');
            elements.nutriModeBatch.setAttribute('aria-selected', 'false');
            renderNutritionDisplay();
          });

          elements.nutriModeBatch.addEventListener('click', () => {
            nutritionMode = 'batch';
            elements.nutriModeBatch.classList.add('active');
            elements.nutriModeServing.classList.remove('active');
            elements.nutriModeBatch.setAttribute('aria-selected', 'true');
            elements.nutriModeServing.setAttribute('aria-selected', 'false');
            renderNutritionDisplay();
          });

          // Hero batch button listeners
          document.querySelectorAll('.sim-batch-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              document.querySelectorAll('.sim-batch-btn').forEach(b => b.classList.remove('active'));
              btn.classList.add('active');
              const serv = Number(btn.getAttribute('data-serv'));
              setHeroDemoServings(serv);
            });
          });

          // Hero CTA button smooth scroll
          if (elements.btnHeroCta) {
            elements.btnHeroCta.addEventListener('click', (e) => {
              e.preventDefault();
              const labSection = document.getElementById('recipe-lab');
              if (labSection) {
                labSection.scrollIntoView({ behavior: 'smooth' });
              }
            });
          }

          // Presets
          elements.presetPancakes.addEventListener('click', () => {
            loadPreset(
              'Fluffy Buttermilk Pancakes',
              '4',
              '6',
              'All-Purpose Flour (cups)',
              '2',
              'Whole Milk (cups)',
              '1.5',
              'Granulated Sugar (tbsp)',
              '4'
            );
          });

          elements.presetLemonade.addEventListener('click', () => {
            loadPreset(
              'Classic Fresh Lemonade',
              '4',
              '8',
              'Fresh Lemon Juice (cups)',
              '1',
              'Cold Filtered Water (cups)',
              '3.5',
              'Pure Cane Sugar (cups)',
              '0.75'
            );
          });

          elements.presetSoup.addEventListener('click', () => {
            loadPreset(
              'Garden Vegetable Soup',
              '6',
              '12',
              'Vegetable Broth (cups)',
              '8',
              'Diced Carrots (cups)',
              '3',
              'Chopped Celery (cups)',
              '2'
            );
          });

          // Slider input
          elements.servingSlider.addEventListener('input', () => {
            elements.destServings.value = elements.servingSlider.value;
            clearFieldError('dest-servings');
            updateLiveMultiplierDisplay();
            if (elements.resultsCard.classList.contains('is-visible')) {
              scaleRecipe();
            } else {
              hideResults();
              saveState(false);
            }
          });

          // Quick adjust buttons
          document.querySelectorAll('.btn-quick-adjust').forEach(btn => {
            btn.addEventListener('click', () => {
              const origVal = Number(elements.origServings.value.trim());
              const factorAttr = btn.getAttribute('data-factor');
              const stepAttr = btn.getAttribute('data-step');

              if (factorAttr) {
                const factor = parseFloat(factorAttr);
                const base = Number.isFinite(origVal) && origVal > 0 ? origVal : 4;
                const newDest = parseFloat((base * factor).toFixed(2));
                elements.destServings.value = formatQuantity(newDest);
              } else if (stepAttr) {
                const step = parseFloat(stepAttr);
                const current = Number(elements.destServings.value.trim());
                const base = Number.isFinite(current) && current > 0 ? current : 4;
                const nextVal = Math.max(0.5, base + step);
                elements.destServings.value = formatQuantity(nextVal);
              }

              clearFieldError('dest-servings');
              updateLiveMultiplierDisplay();

              if (elements.resultsCard.classList.contains('is-visible')) {
                scaleRecipe();
              } else {
                hideResults();
                saveState(false);
              }
            });
          });

          // Preparation Checklist Checkboxes
          elements.check1.addEventListener('change', updatePrepProgress);
          elements.check2.addEventListener('change', updatePrepProgress);
          elements.check3.addEventListener('change', updatePrepProgress);

          // Form fields live input listeners
          formFieldIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
              el.addEventListener('input', () => {
                clearFieldError(id);
                updateLiveMultiplierDisplay();
                hideResults();
                saveState(false);
              });

              el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  scaleRecipe();
                }
              });
            }
          });
        }

        /* --- INITIALIZATION --- */
        document.addEventListener('DOMContentLoaded', () => {
          initEvents();
          loadState();
        });
      })();
