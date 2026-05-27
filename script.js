document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initSettingsNav();
    initMapSelection();
    initMatchmaking();
    initProgressBars();
    initAnimations();
});

function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    const dateTabs = document.querySelectorAll('.date-tab');
    dateTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            dateTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    const modeTabs = document.querySelectorAll('.mode-tab');
    modeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            modeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
}

function initSettingsNav() {
    const navItems = document.querySelectorAll('.settings-nav .nav-item');
    const sections = document.querySelectorAll('.settings-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const sectionId = item.getAttribute('data-section');
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === sectionId) {
                    section.classList.add('active');
                }
            });
        });
    });
}

function initMapSelection() {
    const mapCards = document.querySelectorAll('.map-card');
    mapCards.forEach(card => {
        card.addEventListener('click', () => {
            mapCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        });
    });
}

function initMatchmaking() {
    const startMatchBtn = document.querySelector('.btn-large');
    if (startMatchBtn) {
        startMatchBtn.addEventListener('click', () => {
            const queueSection = document.querySelector('.start-match-section');
            if (queueSection) {
                queueSection.innerHTML = `
                    <div class="queue-animation">
                        <div class="queue-circle"></div>
                        <div class="queue-circle delay-1"></div>
                        <div class="queue-circle delay-2"></div>
                    </div>
                    <p class="queue-status">正在寻找匹配...</p>
                    <p class="queue-info">预计等待时间: 0:45</p>
                `;
            }
        });
    }
}

function initProgressBars() {
    const progressFills = document.querySelectorAll('.progress-fill, .mission-fill, .weapon-fill');
    progressFills.forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0%';
        setTimeout(() => {
            fill.style.width = width;
        }, 500);
    });
}

function initAnimations() {
    const cards = document.querySelectorAll('.news-card, .battle-card, .ranking-item, .stat-card, .member-card, .map-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function confirmDisconnect() {
    if (confirm('确定要断开连接吗？')) {
        alert('已成功断开连接');
    }
}

function goToMatch(matchId) {
    alert(`正在打开比赛 ${matchId} 的详情页面...`);
}

function goToNews(newsId) {
    alert(`正在打开新闻 ${newsId} 的详情页面...`);
}

function selectMap(mapName) {
    const mapCards = document.querySelectorAll('.map-card');
    mapCards.forEach(card => card.classList.remove('selected'));
    
    const selectedCard = document.querySelector(`.map-card[data-map="${mapName}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
}

function startMatchmaking() {
    const queueSection = document.querySelector('.start-match-section');
    if (queueSection) {
        queueSection.innerHTML = `
            <div class="queue-animation">
                <div class="queue-circle"></div>
                <div class="queue-circle delay-1"></div>
                <div class="queue-circle delay-2"></div>
            </div>
            <p class="queue-status">正在寻找匹配...</p>
            <p class="queue-info">预计等待时间: 0:45</p>
        `;
    }
}

const themeBtns = document.querySelectorAll('.theme-btn');
themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        themeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const theme = btn.getAttribute('data-theme');
        document.documentElement.setAttribute('data-theme', theme);
        
        localStorage.setItem('theme', theme);
    });
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    const activeBtn = document.querySelector(`.theme-btn[data-theme="${savedTheme}"]`);
    if (activeBtn) {
        themeBtns.forEach(b => b.classList.remove('active'));
        activeBtn.classList.add('active');
    }
}

const rangeInputs = document.querySelectorAll('input[type="range"]');
rangeInputs.forEach(input => {
    const valueDisplay = input.nextElementSibling;
    if (valueDisplay && valueDisplay.classList.contains('range-value')) {
        input.addEventListener('input', () => {
            valueDisplay.textContent = `${input.value}ms`;
        });
    }
});

const claimBtn = document.querySelector('.claim-btn');
if (claimBtn) {
    claimBtn.addEventListener('click', () => {
        claimBtn.textContent = '已领取';
        claimBtn.disabled = true;
        claimBtn.style.opacity = '0.6';
        claimBtn.style.cursor = 'not-allowed';
        
        setTimeout(() => {
            claimBtn.textContent = '领取奖励';
            claimBtn.disabled = false;
            claimBtn.style.opacity = '1';
            claimBtn.style.cursor = 'pointer';
        }, 3000);
    });
}

const notificationBtn = document.querySelector('.notification-btn');
if (notificationBtn) {
    notificationBtn.addEventListener('click', () => {
        alert('暂无新通知');
    });
}

const inventoryBtn = document.querySelector('.inventory-btn');
if (inventoryBtn) {
    inventoryBtn.addEventListener('click', () => {
        alert('正在打开库存页面...');
    });
}

const inviteBtn = document.querySelector('.current-squad .invite-btn');
if (inviteBtn) {
    inviteBtn.addEventListener('click', () => {
        alert('正在打开邀请玩家界面...');
    });
}

const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                alert(`正在搜索: ${searchTerm}`);
            }
        }
    });
}

const watchBtns = document.querySelectorAll('.watch-btn');
watchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const matchName = btn.parentElement.querySelector('.match-teams .team span')?.textContent || '比赛';
        alert(`正在观看 ${matchName}...`);
    });
});

const spectateBtns = document.querySelectorAll('.spectate-btn');
spectateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const teamName = btn.parentElement.querySelector('.team-info span')?.textContent || '比赛';
        alert(`正在观战 ${teamName}...`);
    });
});

const tournamentButtons = document.querySelectorAll('.tournament-buttons .btn');
tournamentButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('报名')) {
            alert('正在报名参加 Vanguard Masters 2024...');
        } else if (btn.textContent.includes('赛程')) {
            alert('正在查看赛程...');
        }
    });
});

const clanActions = document.querySelectorAll('.clan-actions .btn');
clanActions.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('匹配')) {
            alert('正在发起战队匹配...');
        } else if (btn.textContent.includes('编辑')) {
            alert('正在编辑战队资料...');
        }
    });
});

const profileActions = document.querySelectorAll('.profile-actions .btn');
profileActions.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('编辑')) {
            alert('正在编辑个人资料...');
        } else if (btn.textContent.includes('库存')) {
            alert('正在查看库存...');
        }
    });
});

const saveButtons = document.querySelectorAll('.form-actions .btn-primary');
saveButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('设置已保存！');
    });
});

const cancelButtons = document.querySelectorAll('.form-actions .btn-secondary');
cancelButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('已取消更改');
    });
});

const rankingItems = document.querySelectorAll('.ranking-item');
rankingItems.forEach(item => {
    item.addEventListener('click', () => {
        const playerName = item.querySelector('.player-name')?.textContent;
        if (playerName) {
            alert(`正在查看 ${playerName} 的个人资料...`);
        }
    });
});

const newsCards = document.querySelectorAll('.news-card');
newsCards.forEach(card => {
    card.addEventListener('click', () => {
        const newsTitle = card.querySelector('.news-content h4')?.textContent;
        if (newsTitle) {
            alert(`正在阅读: ${newsTitle}`);
        }
    });
});

const achievementItems = document.querySelectorAll('.achievement-item');
achievementItems.forEach(item => {
    item.addEventListener('click', () => {
        const achievementName = item.querySelector('span')?.textContent;
        if (achievementName) {
            if (item.classList.contains('unlocked')) {
                alert(`成就已解锁: ${achievementName}`);
            } else {
                alert(`成就未解锁: ${achievementName}`);
            }
        }
    });
});

const addMemberButtons = document.querySelectorAll('.add-btn');
addMemberButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('邀请')) {
            alert('正在打开邀请玩家界面...');
        } else if (btn.textContent.includes('分享')) {
            alert('小队代码已复制到剪贴板！');
        }
    });
});

const recruitmentBtn = document.querySelector('.recruitment-card .btn-primary');
if (recruitmentBtn) {
    recruitmentBtn.addEventListener('click', () => {
        alert('正在申请加入战队...');
    });
}

const clanLink = document.querySelector('.clan-link');
if (clanLink) {
    clanLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert('正在跳转到战队页面...');
    });
}

const friendItems = document.querySelectorAll('.friend-item');
friendItems.forEach(item => {
    item.addEventListener('click', () => {
        const friendName = item.querySelector('.friend-name')?.textContent;
        if (friendName) {
            alert(`正在查看 ${friendName} 的个人资料...`);
        }
    });
});

const squadMembers = document.querySelectorAll('.squad-member');
squadMembers.forEach(member => {
    member.addEventListener('click', () => {
        const memberName = member.querySelector('.member-name')?.textContent;
        if (memberName) {
            alert(`正在查看 ${memberName} 的个人资料...`);
        }
    });
});

const memberCards = document.querySelectorAll('.member-card');
memberCards.forEach(card => {
    card.addEventListener('click', () => {
        const memberName = card.querySelector('h4')?.textContent;
        if (memberName) {
            alert(`正在查看 ${memberName} 的个人资料...`);
        }
    });
});

const gameItems = document.querySelectorAll('.game-item');
gameItems.forEach(item => {
    item.addEventListener('click', () => {
        const mapName = item.querySelector('.game-map span')?.textContent;
        if (mapName) {
            alert(`正在查看 ${mapName} 的比赛详情...`);
        }
    });
});

const playerItems = document.querySelectorAll('.player-item');
playerItems.forEach(item => {
    item.addEventListener('click', () => {
        const playerName = item.querySelector('.player-name')?.textContent;
        if (playerName) {
            alert(`正在查看 ${playerName} 的个人资料...`);
        }
    });
});

const clanMatches = document.querySelectorAll('.clan-match');
clanMatches.forEach(match => {
    match.addEventListener('click', () => {
        const matchDate = match.querySelector('.match-date')?.textContent;
        if (matchDate) {
            alert(`正在查看 ${matchDate} 的比赛详情...`);
        }
    });
});