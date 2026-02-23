import React, { useState } from 'react';

export default function HaruLingApp() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [learningStep, setLearningStep] = useState(1);
  const [cardIndex, setCardIndex] = useState(0);

  const vocabulary = [
    { ko: '사진 찍기', th: 'ถ่ายรูป', emoji: '📸' },
    { ko: '노래 부르기', th: 'ร้องเพลง', emoji: '🎤' },
    { ko: '운동하기', th: 'ออกกำลังกาย', emoji: '🏃' },
    { ko: '음악 듣기', th: 'ฟังเพลง', emoji: '🎧' },
    { ko: '영화 보기', th: 'ดูหนัง', emoji: '🎬' },
    { ko: '책 읽기', th: 'อ่านหนังสือ', emoji: '📚' },
    { ko: '요리하기', th: 'ทำอาหาร', emoji: '🍳' },
    { ko: '게임하기', th: 'เล่นเกม', emoji: '🎮' },
  ];

  // 홈 화면
  const HomeScreen = () => (
    <div className="p-4 space-y-4">
      <div className="bg-gradient-to-r from-purple-900 to-pink-900 rounded-2xl p-6 text-white">
        <div className="text-xl mb-2">안녕하세요, Mint! 💜</div>
        <div className="text-sm opacity-90">오늘도 하루 3분 시작할까요?</div>
      </div>

      <div className="bg-purple-100 rounded-xl p-4">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium">🔥 연속 학습 7일</span>
          <span className="text-sm font-medium">⭐ 450/500 XP</span>
        </div>
        <div className="text-sm text-gray-600">🏆 현재 레벨: Lv.1</div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-purple-200">
        <div className="text-lg font-bold mb-2">📚 오늘의 학습</div>
        <div className="text-gray-700 mb-1">1과 - 제 취미는 사진 찍기예요</div>
        <div className="text-sm text-gray-500 mb-3">Day 2/5 📍</div>
        
        <div className="bg-gray-200 rounded-full h-3 mb-3">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full" style={{width: '40%'}}></div>
        </div>
        
        <button 
          onClick={() => setCurrentScreen('learning')}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-bold hover:opacity-90"
        >
          ▶️ 학습 시작하기
        </button>
      </div>

      <div className="bg-white rounded-xl p-4 shadow">
        <div className="text-sm text-gray-600 mb-2">💡 놓친 학습</div>
        <div className="text-purple-600 cursor-pointer">→ Day 1 복습하기</div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow">
        <div className="text-lg font-bold mb-3">🎯 이번 주 목표</div>
        <div className="text-sm text-gray-600 mb-2">5일 연속 학습</div>
        <div className="flex gap-1 mb-2">
          {[1,2,3,4,5,6,7].map(i => (
            <div key={i} className={`w-8 h-8 rounded ${i <= 5 ? 'bg-green-500' : 'bg-gray-300'} flex items-center justify-center text-white text-xs`}>
              {i <= 5 ? '✓' : ''}
            </div>
          ))}
        </div>
        <div className="text-sm text-pink-600 font-medium">앞으로 2일 남음!</div>
      </div>

      <div className="bg-gradient-to-r from-orange-100 to-pink-100 rounded-xl p-4">
        <div className="text-sm font-bold mb-2">📰 커뮤니티 HOT 🔥</div>
        <div className="text-sm text-gray-700">"BTS 지민 한국어 표현 모음"</div>
        <div className="text-xs text-gray-500 mt-1">❤️ 234  💬 45</div>
      </div>
    </div>
  );

  // 학습 화면
  const LearningScreen = () => (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setCurrentScreen('home')} className="text-2xl">←</button>
        <div className="text-sm font-medium">Day 1</div>
        <div className="text-sm text-gray-500">⏱️ 3분</div>
      </div>

      <div className="text-center mb-4">
        <div className="text-lg font-bold mb-2">1과 - 제 취미는 사진 찍기예요</div>
        <div className="bg-gray-200 rounded-full h-2">
          <div className="bg-purple-600 h-2 rounded-full" style={{width: `${(learningStep/4)*100}%`}}></div>
        </div>
        <div className="text-xs text-gray-500 mt-1">{learningStep}/4 단계</div>
      </div>

      {learningStep === 1 && (
        <div className="space-y-4">
          <div className="text-center text-xl font-bold text-purple-600">⭐ 1단계: 어휘 배우기</div>
          
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 text-center shadow-lg">
            <div className="text-6xl mb-4">{vocabulary[cardIndex].emoji}</div>
            <div className="text-2xl font-bold mb-2">{vocabulary[cardIndex].ko}</div>
            <div className="text-xl text-gray-600 mb-4">{vocabulary[cardIndex].th}</div>
            <button className="bg-purple-600 text-white px-6 py-2 rounded-full text-sm">
              🔊 발음 듣기
            </button>
          </div>

          <div className="flex justify-center gap-2">
            {vocabulary.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i === cardIndex ? 'bg-purple-600' : 'bg-gray-300'}`}></div>
            ))}
          </div>

          <div className="text-center text-sm text-gray-500">카드 {cardIndex + 1}/8</div>

          <div className="flex gap-4">
            <button 
              onClick={() => cardIndex > 0 && setCardIndex(cardIndex - 1)}
              className="flex-1 bg-gray-300 py-3 rounded-xl font-medium disabled:opacity-50"
              disabled={cardIndex === 0}
            >
              ← 이전
            </button>
            <button 
              onClick={() => {
                if (cardIndex < vocabulary.length - 1) {
                  setCardIndex(cardIndex + 1);
                } else {
                  setLearningStep(2);
                  setCardIndex(0);
                }
              }}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-bold"
            >
              다음 →
            </button>
          </div>

          <div className="bg-purple-50 p-3 rounded-lg">
            <div className="text-sm">💡 TIP: "찍기"는 태국어로 "ถ่าย"와 비슷해요!</div>
          </div>
        </div>
      )}

      {learningStep === 2 && (
        <div className="space-y-4">
          <div className="text-center text-xl font-bold text-purple-600">⭐ 2단계: 플래시 퀴즈</div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-center mb-4">
              <div className="text-sm text-gray-500 mb-2">문제 1/5</div>
              <div className="text-lg font-bold mb-4">🎯 다음 중 "ถ่ายรูป"의 한국어는?</div>
            </div>

            <div className="space-y-3">
              {['노래 부르기', '사진 찍기', '영화 보기', '책 읽기'].map((option, i) => (
                <button
                  key={i}
                  className="w-full bg-purple-100 hover:bg-purple-200 p-4 rounded-xl text-left font-medium"
                >
                  {String.fromCharCode(65 + i)}) {option}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setLearningStep(3)}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-bold"
          >
            다음 단계 →
          </button>
        </div>
      )}

      {learningStep === 3 && (
        <div className="space-y-4">
          <div className="text-center text-xl font-bold text-purple-600">⭐ 3단계: 듣고 따라하기</div>
          
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 text-center">
            <div className="text-sm text-gray-600 mb-3">🎧 원어민 발음 듣기</div>
            <div className="text-xl font-bold mb-2">"제 취미는 사진 찍기예요"</div>
            <div className="text-sm text-gray-600 mb-4">(งานอดิเรกของฉันคือการถ่ายรูปค่ะ)</div>
            
            <div className="flex gap-3 justify-center">
              <button className="bg-purple-600 text-white px-6 py-3 rounded-full">
                🔊 들어보기
              </button>
              <button className="bg-pink-600 text-white px-6 py-3 rounded-full">
                🎤 따라하기
              </button>
            </div>

            <div className="mt-4 p-3 bg-white rounded-lg">
              <div className="text-sm font-medium mb-1">발음 점수</div>
              <div className="text-2xl">⭐⭐⭐⭐☆</div>
              <div className="text-purple-600 font-bold">85점</div>
            </div>
          </div>

          <button 
            onClick={() => setLearningStep(4)}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-bold"
          >
            다음 단계 →
          </button>
        </div>
      )}

      {learningStep === 4 && (
        <div className="space-y-4">
          <div className="text-center text-xl font-bold text-purple-600">⭐ 4단계: K-컬쳐 타임!</div>
          
          <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-6">
            <div className="text-center mb-4">
              <div className="text-lg font-bold mb-2">💡 오늘의 K-POP 연결</div>
              <div className="text-sm text-gray-600 mb-3">아이유(IU)의 취미는?</div>
              <div className="text-3xl mb-2">📸</div>
              <div className="text-xl font-bold text-purple-600">사진 찍기</div>
            </div>

            <div className="bg-white rounded-lg p-4 text-sm">
              "오늘 배운 '사진 찍기'는 아이유도 즐기는 취미예요!"
            </div>

            <button className="w-full bg-pink-500 text-white py-2 rounded-lg mt-3">
              아이유 인스타그램 사진 보기
            </button>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white text-center">
            <div className="text-3xl mb-4">🎉</div>
            <div className="text-2xl font-bold mb-4">Day 1 완료!</div>
            <div className="space-y-2 mb-4">
              <div>⭐ +50 XP</div>
              <div>🏆 뱃지: 첫걸음</div>
              <div>🔥 연속 학습: 7일</div>
            </div>
            <button 
              onClick={() => {
                setCurrentScreen('home');
                setLearningStep(1);
                setCardIndex(0);
              }}
              className="bg-white text-purple-600 px-6 py-3 rounded-full font-bold"
            >
              완료!
            </button>
          </div>
        </div>
      )}

      <div className="bg-gray-100 p-3 rounded-lg text-xs text-center text-gray-600">
        📊 진행: 어휘 → 퀴즈 → 발음 → K-컬쳐
      </div>
    </div>
  );

  // 랭크 화면
  const RankScreen = () => {
    const rankings = [
      { rank: 1, name: 'Ploy', xp: 1240, streak: 21, level: 3, location: '방콕', medal: '🥇' },
      { rank: 2, name: 'Som', xp: 980, streak: 14, level: 2, location: '치앙마이', medal: '🥈' },
      { rank: 3, name: 'Beam', xp: 850, streak: 10, level: 2, location: '푸켓', medal: '🥉' },
    ];

    return (
      <div className="p-4 space-y-4">
        <div className="text-center mb-4">
          <div className="text-2xl font-bold mb-2">🏆 Leaderboard</div>
          <div className="flex gap-2 justify-center">
            <button className="px-4 py-2 bg-purple-600 text-white rounded-full text-sm font-medium">
              이번 주
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-600 rounded-full text-sm">
              이번 달
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-600 rounded-full text-sm">
              전체
            </button>
          </div>
        </div>

        <div className="text-lg font-bold mb-3">🌟 이번 주 TOP 3</div>

        {rankings.map((user, i) => (
          <div key={i} className={`rounded-xl p-4 ${i === 0 ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 border-2 border-yellow-400' : i === 1 ? 'bg-gradient-to-r from-gray-100 to-gray-200' : 'bg-gradient-to-r from-orange-100 to-orange-200'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{user.medal}</div>
                <div>
                  <div className="font-bold text-lg">{user.rank}위 - {user.name}</div>
                  <div className="text-sm text-gray-600">⭐ {user.xp.toLocaleString()} XP</div>
                  <div className="text-xs text-gray-500">🔥 연속 {user.streak}일 | Lv.{user.level}</div>
                  <div className="text-xs text-gray-500">📍 {user.location}</div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="bg-purple-100 border-2 border-purple-400 rounded-xl p-4">
          <div className="text-center">
            <div className="text-sm text-gray-600 mb-1">📍 나의 순위</div>
            <div className="text-xl font-bold mb-2">#12 Mint (you)</div>
            <div className="text-sm mb-2">⭐ 450 XP | 🔥 7일</div>
            <div className="text-sm text-purple-600 font-medium">
              ↗️ 지난주보다 3계단 상승!
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-4 text-white text-center">
          <div className="font-bold mb-2">🎯 10위권 진입까지</div>
          <div className="text-2xl font-bold mb-3">+400 XP 필요!</div>
          <button className="bg-white text-purple-600 px-6 py-2 rounded-full font-bold">
            친구 초대하고 +50 XP 받기
          </button>
        </div>
      </div>
    );
  };

  // 커뮤니티 화면
  const CommunityScreen = () => {
    const posts = [
      {
        user: 'Ploy',
        handle: '@ploy_bkk',
        time: '2시간 전',
        content: 'BTS 지민이 브이로그에서 쓴 한국어 표현 정리했어요! 💜\n\n"맛있겠다" "너무 좋아" "파이팅!" 같은 표현들',
        images: 3,
        likes: 234,
        comments: 45,
        shares: 12,
        hot: true
      },
      {
        user: 'Som',
        handle: '@som_thai',
        time: '5시간 전',
        content: 'Day 10 완료! 🎉\n발음 점수 95점 받았어요\n연습하면 진짜 늘어요 ㅠㅠ\n\n#하루링챌린지 #한국어공부',
        likes: 89,
        comments: 23,
        shares: 5
      },
      {
        user: 'HaruLing 공식',
        handle: '@haruling_official',
        time: '1일 전',
        content: '🎊 이벤트 공지!\n\n이번 주 연속학습 7일 달성한 분들 중 추첨 10명에게 블랙핑크 콘서트 티켓! 🎫',
        likes: 456,
        comments: 128,
        shares: 89,
        official: true
      }
    ];

    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-bold">💬 Community</div>
          <button className="text-2xl">🔍</button>
        </div>

        <div className="flex gap-2 mb-4">
          <button className="px-4 py-2 bg-purple-600 text-white rounded-full text-sm font-medium">
            인기글
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-600 rounded-full text-sm">
            최신글
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-600 rounded-full text-sm">
            팔로잉
          </button>
        </div>

        {posts.map((post, i) => (
          <div key={i} className="bg-white rounded-xl p-4 shadow border border-gray-200">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-300 rounded-full flex items-center justify-center text-xl">
                👤
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold">{post.user}</span>
                  {post.hot && <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded">🔥HOT</span>}
                  {post.official && <span className="text-xs bg-purple-500 text-white px-2 py-0.5 rounded">📢</span>}
                </div>
                <div className="text-xs text-gray-500">{post.handle} · {post.time}</div>
              </div>
            </div>

            <div className="mb-3 whitespace-pre-line text-sm">{post.content}</div>

            {post.images && (
              <div className="bg-gray-100 rounded-lg p-3 mb-3 text-center text-sm text-gray-600">
                📎 이미지 {post.images}장
              </div>
            )}

            <div className="flex gap-6 text-sm text-gray-600">
              <span>❤️ {post.likes}</span>
              <span>💬 {post.comments}</span>
              <span>🔁 {post.shares}</span>
            </div>
          </div>
        ))}

        <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-bold">
          ✏️ 새 글 작성하기
        </button>
      </div>
    );
  };

  // 내 정보 화면
  const ProfileScreen = () => (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setCurrentScreen('home')} className="text-2xl">←</button>
        <div className="text-lg font-bold">프로필</div>
        <button className="text-2xl">⚙️</button>
      </div>

      <div className="text-center mb-6">
        <div className="w-24 h-24 bg-purple-300 rounded-full mx-auto mb-3 flex items-center justify-center text-4xl">
          👤
        </div>
        <div className="text-xl font-bold mb-1">Mint (민트) 💜</div>
        <div className="text-sm text-gray-600">@mint_bkk</div>
        <div className="text-sm text-gray-500">📍 방콕, 태국</div>
      </div>

      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-4 grid grid-cols-2 gap-3">
        <div className="text-center">
          <div className="text-xs text-gray-600">연속 학습</div>
          <div className="text-2xl font-bold">🔥 7일</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-600">총 XP</div>
          <div className="text-2xl font-bold">⭐ 450</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-600">현재 레벨</div>
          <div className="text-xl font-bold">🏆 Lv.1</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-600">정답률</div>
          <div className="text-xl font-bold">🎯 78%</div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow">
        <div className="font-bold mb-3">📊 학습 통계</div>
        <div className="text-sm text-gray-600 mb-2">이번 주</div>
        <div className="flex gap-2 mb-3">
          {['월','화','수','목','금','토','일'].map((day, i) => (
            <div key={i} className="flex-1 text-center">
              <div className="text-xs text-gray-500 mb-1">{day}</div>
              <div className="w-full h-8 bg-green-500 rounded flex items-center justify-center text-white">
                ✅
              </div>
            </div>
          ))}
        </div>
        <div className="text-sm text-gray-600">
          <div>평균 학습시간: 3분/일</div>
          <div>획득 XP: +350</div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow">
        <div className="font-bold mb-3">🏅 획득한 뱃지</div>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="text-3xl mb-1">🎖️</div>
            <div className="text-xs">첫걸음</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">🔥</div>
            <div className="text-xs">일주일</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">⭐</div>
            <div className="text-xs">성실</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">🎯</div>
            <div className="text-xs">명사수</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">💬</div>
            <div className="text-xs">소통왕</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">📸</div>
            <div className="text-xs">팬클럽</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow">
        <div className="font-bold mb-3">💝 내가 좋아하는 K-컨텐츠</div>
        <div className="space-y-2 text-sm">
          <div>❤️ BTS, BLACKPINK</div>
          <div>🎬 스물다섯 스물하나</div>
          <div>🍜 한국 음식 ASMR</div>
        </div>
      </div>

      <div className="space-y-2">
        <button className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium">
          ✏️ 프로필 수정
        </button>
        <button className="w-full bg-pink-600 text-white py-3 rounded-xl font-medium">
          💰 프리미엄 구독
        </button>
      </div>
    </div>
  );

  // 네비게이션 바
  const NavBar = () => {
    const navItems = [
      { id: 'home', icon: '🏠', label: '홈' },
      { id: 'learning', icon: '📖', label: '학습' },
      { id: 'rank', icon: '🏆', label: '랭크' },
      { id: 'community', icon: '💬', label: '커뮤니티' },
      { id: 'profile', icon: '👤', label: '내정보' },
    ];

    return (
      <div className="border-t border-gray-200 bg-white">
        <div className="flex justify-around py-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`flex flex-col items-center py-1 px-3 ${currentScreen === item.id ? 'text-purple-600' : 'text-gray-400'}`}
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <div className="text-xs font-medium">{item.label}</div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 h-screen flex flex-col">
      {/* 상단 상태바 */}
      <div className="bg-purple-900 text-white px-4 py-2 flex justify-between items-center">
        <div className="text-sm">9:41</div>
        <div className="font-bold text-lg">HaruLing</div>
        <div className="text-sm">🔋 88%</div>
      </div>

      {/* 메인 컨텐츠 */}
      <div className="flex-1 overflow-y-auto">
        {currentScreen === 'home' && <HomeScreen />}
        {currentScreen === 'learning' && <LearningScreen />}
        {currentScreen === 'rank' && <RankScreen />}
        {currentScreen === 'community' && <CommunityScreen />}
        {currentScreen === 'profile' && <ProfileScreen />}
      </div>

      {/* 하단 네비게이션 */}
      <NavBar />
    </div>
  );
}
