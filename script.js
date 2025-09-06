document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('survey-form');
    const resultContainer = document.getElementById('result');
    const constitutionResult = document.getElementById('constitution-result');
    const treatmentPlan = document.getElementById('treatment-plan');
    const printBtn = document.getElementById('print-btn');
    const saveBtn = document.getElementById('save-btn');

    // 体质类型及其对应的问题范围
    const constitutionTypes = {
        '平和质': { start: 1, end: 5 },
        '气虚质': { start: 6, end: 10 },
        '阳虚质': { start: 11, end: 15 },
        '阴虚质': { start: 16, end: 20 },
        '痰湿质': { start: 21, end: 25 },
        '湿热质': { start: 26, end: 30 },
        '血瘀质': { start: 31, end: 35 },
        '气郁质': { start: 36, end: 40 },
        '特禀质': { start: 41, end: 45 }
    };

    // 精油调理方案数据库
    const essentialOilTreatments = {
        '平和质': {
            '一个月': {
                '精油组合': '薰衣草2滴 + 柠檬2滴 + 甜橙1滴',
                '使用方法': '香薰或按摩使用，每天1-2次',
                '功效': '维持身心平衡，增强免疫力',
                '注意事项': '平和体质可选择温和的精油，避免刺激性强的精油'
            },
            '三个月': {
                '精油组合': '薰衣草2滴 + 柠檬2滴 + 甜橙1滴（第一个月）；依兰2滴 + 佛手柑1滴 + 茉莉1滴（第二个月）；罗马洋甘菊2滴 + 玫瑰1滴 + 天竺葵2滴（第三个月）',
                '使用方法': '香薰或按摩使用，每天1-2次，每月更换精油组合',
                '功效': '长期维持身心平衡，增强免疫力，改善睡眠质量',
                '注意事项': '根据季节变化适当调整精油组合'
            },
            '半年': {
                '精油组合': '前三个月同"三个月"方案；后三个月：马郁兰2滴 + 迷迭香1滴 + 尤加利1滴（第四个月）；檀香2滴 + 乳香1滴 + 没药1滴（第五个月）；柏木2滴 + 杜松子1滴 + 葡萄柚2滴（第六个月）',
                '使用方法': '香薰或按摩使用，每天1-2次，每月更换精油组合',
                '功效': '全面调理身心，增强免疫系统，改善睡眠，提升生活质量',
                '注意事项': '根据季节和个人反馈适当调整精油组合'
            }
        },
        '气虚质': {
            '一个月': {
                '精油组合': '迷迭香2滴 + 胡椒薄荷2滴 + 葡萄柚1滴',
                '使用方法': '按摩胸腹部和背部，每天1-2次',
                '功效': '提升能量，改善疲劳感，增强免疫力',
                '注意事项': '避免睡前使用提神类精油'
            },
            '三个月': {
                '精油组合': '迷迭香2滴 + 胡椒薄荷2滴 + 葡萄柚1滴（第一个月）；尤加利2滴 + 柠檬2滴 + 黑胡椒1滴（第二个月）；罗勒2滴 + 生姜2滴 + 甜橙1滴（第三个月）',
                '使用方法': '按摩胸腹部和背部，每天1-2次，每月更换精油组合',
                '功效': '持续提升能量，改善气虚症状，增强脾胃功能',
                '注意事项': '气虚体质者应避免过度劳累，结合精油使用与适当休息'
            },
            '半年': {
                '精油组合': '前三个月同"三个月"方案；后三个月：茴香2滴 + 肉桂叶1滴 + 柏木2滴（第四个月）；杜松子2滴 + 马郁兰2滴 + 依兰1滴（第五个月）；乳香2滴 + 没药1滴 + 檀香2滴（第六个月）',
                '使用方法': '按摩胸腹部和背部，每天1-2次，每月更换精油组合',
                '功效': '全面调理气虚体质，增强脏腑功能，提高身体能量水平',
                '注意事项': '长期调理需结合饮食调整和适当运动'
            }
        },
        '阳虚质': {
            '一个月': {
                '精油组合': '生姜3滴 + 黑胡椒2滴 + 肉桂叶1滴',
                '使用方法': '按摩腹部、腰部和足部，每天1-2次',
                '功效': '温阳散寒，改善手脚冰凉，增强新陈代谢',
                '注意事项': '肉桂精油浓度不宜过高，避免皮肤刺激'
            },
            '三个月': {
                '精油组合': '生姜3滴 + 黑胡椒2滴 + 肉桂叶1滴（第一个月）；迷迭香2滴 + 马郁兰2滴 + 丁香1滴（第二个月）；杜松子2滴 + 胡椒薄荷2滴 + 罗勒1滴（第三个月）',
                '使用方法': '按摩腹部、腰部和足部，每天1-2次，每月更换精油组合',
                '功效': '持续温阳散寒，改善阳虚症状，增强肾阳',
                '注意事项': '阳虚体质者应避免寒凉食物，保持身体温暖'
            },
            '半年': {
                '精油组合': '前三个月同"三个月"方案；后三个月：茴香2滴 + 柏木2滴 + 肉桂叶1滴（第四个月）；乳香2滴 + 没药2滴 + 黑胡椒1滴（第五个月）；檀香2滴 + 生姜2滴 + 丁香1滴（第六个月）',
                '使用方法': '按摩腹部、腰部和足部，每天1-2次，每月更换精油组合',
                '功效': '全面调理阳虚体质，增强肾阳，改善畏寒怕冷，提高身体能量',
                '注意事项': '长期调理需结合温热性食物和适当运动'
            }
        },
        '阴虚质': {
            '一个月': {
                '精油组合': '薰衣草3滴 + 洋甘菊2滴 + 玫瑰1滴',
                '使用方法': '香薰或按摩颈部和胸部，每天1-2次',
                '功效': '滋阴润燥，平衡情绪，改善口干舌燥',
                '注意事项': '阴虚体质应避免辛辣刺激性食物'
            },
            '三个月': {
                '精油组合': '薰衣草3滴 + 洋甘菊2滴 + 玫瑰1滴（第一个月）；天竺葵2滴 + 依兰2滴 + 茉莉1滴（第二个月）；檀香2滴 + 乳香2滴 + 没药1滴（第三个月）',
                '使用方法': '香薰或按摩颈部和胸部，每天1-2次，每月更换精油组合',
                '功效': '持续滋阴润燥，平衡阴阳，改善阴虚症状',
                '注意事项': '阴虚体质者应保持充分休息，避免过度劳累'
            },
            '半年': {
                '精油组合': '前三个月同"三个月"方案；后三个月：柏木2滴 + 佛手柑1滴 + 薰衣草2滴（第四个月）；洋甘菊2滴 + 玫瑰1滴 + 天竺葵2滴（第五个月）；茉莉1滴 + 依兰2滴 + 檀香2滴（第六个月）',
                '使用方法': '香薰或按摩颈部和胸部，每天1-2次，每月更换精油组合',
                '功效': '全面调理阴虚体质，滋阴润燥，平衡阴阳，改善口干舌燥和手足心热',
                '注意事项': '长期调理需结合滋阴食物和情绪管理'
            }
        },
        '痰湿质': {
            '一个月': {
                '精油组合': '柠檬3滴 + 葡萄柚2滴 + 迷迭香1滴',
                '使用方法': '按摩腹部和胸部，每天1-2次',
                '功效': '化痰祛湿，促进新陈代谢，减轻胸闷感',
                '注意事项': '柑橘类精油使用后避免阳光直射'
            },
            '三个月': {
                '精油组合': '柠檬3滴 + 葡萄柚2滴 + 迷迭香1滴（第一个月）；尤加利2滴 + 茶树2滴 + 杜松子1滴（第二个月）；柏木2滴 + 罗勒2滴 + 胡椒薄荷1滴（第三个月）',
                '使用方法': '按摩腹部和胸部，每天1-2次，每月更换精油组合',
                '功效': '持续化痰祛湿，促进淋巴循环，改善痰湿症状',
                '注意事项': '痰湿体质者应避免甜腻油腻食物，保持规律运动'
            },
            '半年': {
                '精油组合': '前三个月同"三个月"方案；后三个月：柠檬3滴 + 杜松子2滴 + 黑胡椒1滴（第四个月）；葡萄柚2滴 + 迷迭香2滴 + 生姜1滴（第五个月）；茶树2滴 + 尤加利2滴 + 柏木1滴（第六个月）',
                '使用方法': '按摩腹部和胸部，每天1-2次，每月更换精油组合',
                '功效': '全面调理痰湿体质，化痰祛湿，促进新陈代谢，改善体型肥胖和胸闷痰多',
                '注意事项': '长期调理需结合低糖低脂饮食和有氧运动'
            }
        },
        '湿热质': {
            '一个月': {
                '精油组合': '薄荷3滴 + 茶树2滴 + 柠檬1滴',
                '使用方法': '按摩腹部和足部，每天1-2次',
                '功效': '清热祛湿，改善口苦口干，减轻身体沉重感',
                '注意事项': '柑橘类精油使用后避免阳光直射'
            },
            '三个月': {
                '精油组合': '薄荷3滴 + 茶树2滴 + 柠檬1滴（第一个月）；尤加利2滴 + 葡萄柚2滴 + 迷迭香1滴（第二个月）；佛手柑2滴 + 杜松子2滴 + 柏木1滴（第三个月）',
                '使用方法': '按摩腹部和足部，每天1-2次，每月更换精油组合',
                '功效': '持续清热祛湿，改善湿热症状，促进代谢排毒',
                '注意事项': '湿热体质者应避免辛辣油腻食物，多饮水'
            },
            '半年': {
                '精油组合': '前三个月同"三个月"方案；后三个月：茶树2滴 + 柠檬2滴 + 薄荷1滴（第四个月）；杜松子2滴 + 尤加利2滴 + 葡萄柚1滴（第五个月）；柏木2滴 + 佛手柑2滴 + 迷迭香1滴（第六个月）',
                '使用方法': '按摩腹部和足部，每天1-2次，每月更换精油组合',
                '功效': '全面调理湿热体质，清热祛湿，改善面垢油光、口苦口干和大便黏滞',
                '注意事项': '长期调理需结合清淡饮食和规律作息'
            }
        },
        '血瘀质': {
            '一个月': {
                '精油组合': '乳香2滴 + 没药2滴 + 生姜1滴',
                '使用方法': '按摩腹部、背部和四肢，每天1-2次',
                '功效': '活血化瘀，改善血液循环，减轻疼痛不适',
                '注意事项': '按摩时力度适中，避免过重刺激'
            },
            '三个月': {
                '精油组合': '乳香2滴 + 没药2滴 + 生姜1滴（第一个月）；黑胡椒2滴 + 迷迭香2滴 + 柏木1滴（第二个月）；杜松子2滴 + 柠檬2滴 + 葡萄柚1滴（第三个月）',
                '使用方法': '按摩腹部、背部和四肢，每天1-2次，每月更换精油组合',
                '功效': '持续活血化瘀，改善血瘀症状，促进气血畅通',
                '注意事项': '血瘀体质者应避免久坐久站，保持适度运动'
            },
            '半年': {
                '精油组合': '前三个月同"三个月"方案；后三个月：没药2滴 + 乳香2滴 + 黑胡椒1滴（第四个月）；迷迭香2滴 + 杜松子2滴 + 生姜1滴（第五个月）；柏木2滴 + 柠檬2滴 + 胡椒薄荷1滴（第六个月）',
                '使用方法': '按摩腹部、背部和四肢，每天1-2次，每月更换精油组合',
                '功效': '全面调理血瘀体质，活血化瘀，改善肤色晦暗、口唇颜色偏暗和健忘症状',
                '注意事项': '长期调理需结合温和运动和情绪管理'
            }
        },
        '气郁质': {
            '一个月': {
                '精油组合': '佛手柑3滴 + 薰衣草2滴 + 依兰1滴',
                '使用方法': '香薰或按摩胸部和腹部，每天1-2次',
                '功效': '疏肝解郁，平衡情绪，减轻胸闷感',
                '注意事项': '佛手柑精油使用后避免阳光直射'
            },
            '三个月': {
                '精油组合': '佛手柑3滴 + 薰衣草2滴 + 依兰1滴（第一个月）；甜橙2滴 + 天竺葵2滴 + 茉莉1滴（第二个月）；柠檬2滴 + 洋甘菊2滴 + 玫瑰1滴（第三个月）',
                '使用方法': '香薰或按摩胸部和腹部，每天1-2次，每月更换精油组合',
                '功效': '持续疏肝解郁，改善气郁症状，平衡情绪',
                '注意事项': '气郁体质者应保持心情舒畅，避免情绪压抑'
            },
            '半年': {
                '精油组合': '前三个月同"三个月"方案；后三个月：薰衣草2滴 + 佛手柑2滴 + 甜橙1滴（第四个月）；依兰2滴 + 天竺葵2滴 + 柠檬1滴（第五个月）；茉莉1滴 + 玫瑰1滴 + 洋甘菊3滴（第六个月）',
                '使用方法': '香薰或按摩胸部和腹部，每天1-2次，每月更换精油组合',
                '功效': '全面调理气郁体质，疏肝解郁，改善神情抑郁、情感脆弱和胸闷症状',
                '注意事项': '长期调理需结合情绪管理和适当运动'
            }
        },
        '特禀质': {
            '一个月': {
                '精油组合': '洋甘菊3滴 + 薰衣草2滴 + 茶树1滴',
                '使用方法': '香薰使用，每天1-2次',
                '功效': '舒缓过敏反应，减轻不适症状，增强免疫调节',
                '注意事项': '特禀质体质者应先做皮肤测试，确认无过敏反应'
            },
            '三个月': {
                '精油组合': '洋甘菊3滴 + 薰衣草2滴 + 茶树1滴（第一个月）；天竺葵2滴 + 乳香2滴 + 没药1滴（第二个月）；檀香2滴 + 柏木2滴 + 尤加利1滴（第三个月）',
                '使用方法': '香薰使用，每天1-2次，每月更换精油组合',
                '功效': '持续舒缓过敏体质，增强免疫调节，减轻过敏症状',
                '注意事项': '特禀质体质者应避免接触已知过敏原，保持环境清洁'
            },
            '半年': {
                '精油组合': '前三个月同"三个月"方案；后三个月：薰衣草2滴 + 洋甘菊2滴 + 乳香1滴（第四个月）；茶树2滴 + 天竺葵2滴 + 没药1滴（第五个月）；柏木2滴 + 檀香2滴 + 尤加利1滴（第六个月）',
                '使用方法': '香薰使用，每天1-2次，每月更换精油组合',
                '功效': '全面调理特禀质体质，舒缓过敏反应，增强免疫调节，改善过敏症状',
                '注意事项': '长期调理需结合生活环境改善和饮食调整'
            }
        }
    };

    // 表单提交处理
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取个人信息
        const name = document.getElementById('name').value;
        const gender = document.getElementById('gender').value;
        const age = document.getElementById('age').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        
        // 计算各体质得分
        const scores = calculateConstitutionScores();
        
        // 确定主要体质类型
        const mainConstitution = determineMainConstitution(scores);
        
        // 显示结果
        displayResults(name, gender, age, phone, date, scores, mainConstitution);
    });

    // 计算各体质得分
    function calculateConstitutionScores() {
        const scores = {};
        
        // 遍历每种体质类型
        for (const [type, range] of Object.entries(constitutionTypes)) {
            let score = 0;
            let count = 0;
            
            // 计算该体质类型的问题得分总和
            for (let i = range.start; i <= range.end; i++) {
                const questionValue = parseInt(document.querySelector(`input[name="q${i}"]:checked`)?.value || 0);
                if (questionValue > 0) {
                    score += questionValue;
                    count++;
                }
            }
            
            // 计算平均分（如果有回答的问题）
            scores[type] = count > 0 ? (score / count).toFixed(1) : 0;
        }
        
        return scores;
    }

    // 确定主要体质类型
    function determineMainConstitution(scores) {
        // 平和质的判定条件特殊：平和质得分≥3.5分，其他体质得分均<3分
        if (parseFloat(scores['平和质']) >= 3.5) {
            let isPingHe = true;
            for (const [type, score] of Object.entries(scores)) {
                if (type !== '平和质' && parseFloat(score) >= 3) {
                    isPingHe = false;
                    break;
                }
            }
            if (isPingHe) return '平和质';
        }
        
        // 其他体质：得分≥3分为该种体质
        const constitutions = [];
        for (const [type, score] of Object.entries(scores)) {
            if (type !== '平和质' && parseFloat(score) >= 3) {
                constitutions.push({ type, score: parseFloat(score) });
            }
        }
        
        // 按得分从高到低排序
        constitutions.sort((a, b) => b.score - a.score);
        
        // 如果没有任何体质得分≥3分，则取得分最高的体质
        if (constitutions.length === 0) {
            let highestType = '平和质';
            let highestScore = parseFloat(scores['平和质']);
            
            for (const [type, score] of Object.entries(scores)) {
                if (parseFloat(score) > highestScore) {
                    highestType = type;
                    highestScore = parseFloat(score);
                }
            }
            
            return highestType;
        }
        
        // 返回得分最高的体质类型
        return constitutions[0].type;
    }

    // 显示结果
    function displayResults(name, gender, age, phone, date, scores, mainConstitution) {
        // 构建体质结果HTML
        let constitutionHTML = `
            <h3>${name}的体质辨识结果</h3>
            <p><strong>主要体质类型：</strong>${mainConstitution}</p>
            <p><strong>各体质得分：</strong></p>
            <ul>
        `;
        
        // 添加各体质得分
        for (const [type, score] of Object.entries(scores)) {
            constitutionHTML += `<li>${type}: ${score}</li>`;
        }
        
        constitutionHTML += `</ul>
            <p><strong>填表日期：</strong>${date}</p>
            <p><strong>个人信息：</strong>${gender}, ${age}岁, 联系电话: ${phone || '未提供'}</p>
        `;
        
        // 显示体质结果
        constitutionResult.innerHTML = constitutionHTML;
        
        // 构建调理方案HTML
        let treatmentHTML = `
            <h3>${mainConstitution}的精油调理方案</h3>
            <div class="treatment-periods">
        `;
        
        // 添加不同周期的调理方案
        const periods = ['一个月', '三个月', '半年'];
        for (const period of periods) {
            const plan = essentialOilTreatments[mainConstitution][period];
            treatmentHTML += `
                <div class="treatment-period">
                    <h4>${period}调理方案</h4>
                    <p><strong>精油组合：</strong>${plan['精油组合']}</p>
                    <p><strong>使用方法：</strong>${plan['使用方法']}</p>
                    <p><strong>功效：</strong>${plan['功效']}</p>
                    <p><strong>注意事项：</strong>${plan['注意事项']}</p>
                </div>
            `;
        }
        
        treatmentHTML += `</div>`;
        
        // 显示调理方案
        treatmentPlan.innerHTML = treatmentHTML;
        
        // 显示结果容器
        resultContainer.style.display = 'block';
        
        // 滚动到结果区域
        resultContainer.scrollIntoView({ behavior: 'smooth' });
    }

    // 打印结果
    printBtn.addEventListener('click', function() {
        window.print();
    });

    // 保存结果（导出为PDF）
    saveBtn.addEventListener('click', function() {
        alert('此功能需要在服务器环境下运行，请使用打印功能并选择"另存为PDF"');
    });
});