export default function LoginForm({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center bg-background font-sans">
      <h1 className="text-3xl font-bold text-primary mb-8">로그인 페이지</h1>
      <form className="flex flex-col gap-4 w-80">
        <input type="text" placeholder="아이디" className="border p-2 rounded" />
        <input type="password" placeholder="비밀번호" className="border p-2 rounded" />
        <button type="submit" className="bg-blue-600 text-white py-2 rounded font-semibold">로그인</button>
      </form>
      {onClose && (
        <button className="mt-6 text-sm text-muted-foreground underline" onClick={onClose}>닫기</button>
      )}
    </div>
  );
}
