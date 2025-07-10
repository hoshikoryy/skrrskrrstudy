import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { Header } from "./components/Header";
// import { UserList } from "./components/UserList";
// import { Footer } from "./components/Footer";
// ここが重要！ UserRegistrationFormをインポートします
import UserRegistrationForm from './components/UserRegistrationForm'; // UserRegistrationForm.tsxの正しいパスに調整してください

// QueryClientを作成
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    // <QueryClientProvider client={queryClient}>
    //   <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-800">
    //     <Header />

    //     <main className="flex-grow">
    //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    //         <div className="bg-white dark:bg-gray-900 overflow-hidden shadow rounded-lg">
    //           <div className="px-4 py-5 sm:p-6">
    //             <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
    //               ユーザー一覧
    //             </h2>
    //             <UserList />
    //           </div>
    //         </div>
    //       </div>
    //     </main>

    //     <Footer />
    //   </div>
    // </QueryClientProvider>

    <QueryClientProvider client={queryClient}>
      <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-800">
        {/* <Header /> */} {/* ヘッダーが必要であればコメントを外してください */}

        <main className="flex-grow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

            {/* ユーザー登録フォームのセクションを追加 */}
            <div className="bg-white dark:bg-gray-900 overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  新規ユーザー登録
                </h2>
                <UserRegistrationForm />

              </div>
            </div>
          </div>
        </main>

        {/* <Footer /> */}
      </div>
    </QueryClientProvider>
  );
}
export default App;
