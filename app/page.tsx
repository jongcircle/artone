import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="text-center space-y-8 p-8">
        <h1 className="text-6xl font-bold text-gray-900">
          ARTONE
        </h1>
        <p className="text-xl text-gray-600 max-w-md">
          전시와 클래식 공연을 큐레이션하고 추천하는 서비스
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/admin/events"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Admin 콘솔
          </Link>
          <Link
            href="/events"
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
          >
            이벤트 보기
          </Link>
        </div>
      </div>
    </div>
  );
}
