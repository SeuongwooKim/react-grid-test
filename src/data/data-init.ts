export const testData = () => {
    const data = [];
    const categories = ['공지사항', '자유게시판', '질문답변', '정보공유'];
    const authors = ['김철수', '이영희', '박민수', '최지우', '정다은'];

    for (let i = 1; i <= 100; i++) {
        data.push({
            id: i,
            title: `테스트 게시물 제목 ${i}번입니다.`,
            author: authors[i % authors.length],
            category: categories[i % categories.length],
            views: Math.floor(Math.random() * 1000), // 랜덤 조회수
            createdAt: `2026-04-${(i % 30) + 1 < 10 ? '0' : ''}${(i % 30) + 1}`
        });
    }
    return data;
};