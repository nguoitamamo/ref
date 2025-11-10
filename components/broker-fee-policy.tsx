"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function BrokerFeePolicy() {
  const [activeTab, setActiveTab] = useState("Spot & Futures")

  const vipTiers = [
    {
      level: "VIP 1",
      commission: "10%",
      balance: "> 30,000 USDT",
    },
    {
      level: "VIP 2",
      commission: "12%",
      balance: "30,000 - 100,000 USDT",
    },
    {
      level: "VIP 3",
      commission: "14%",
      balance: "100,000 - 250,000 USDT",
    },
    {
      level: "VIP 4",
      commission: "16%",
      balance: "250,000 - 750,000 USDT",
    },
    {
      level: "VIP 5",
      commission: "18%",
      balance: "750,000 - 1,300,000 USDT",
    },
    {
      level: "VIP 6",
      commission: "20%",
      balance: "> 1,300,000 USDT",
    },
  ]

  const Header = () => (
    <div className="mb-12 pb-8 border-b border-slate-700">
      <div className="flex items-center gap-4 mb-6">
        {/* <div className="w-12 h-12 bg-amber-400 rounded-lg flex items-center justify-center">
          <span className="text-slate-950 font-bold text-xl">Logo</span>
        </div> */}
        <h1 className="text-2xl md:text-4xl font-bold" style={{ color: "rgb(249 214 73)" }}>
          Thu Nhập Hoa Hồng Cho Người Dùng Từ Các Chương Trình Của Sàn AICEX
        </h1>
      </div>
      {/* <p className="text-gray-400 text-base">Khám phá các chính sách hoàn phí và cấu trúc hoa hồng của chúng tôi</p> */}
    </div>
  )

  const SpotFuturesContent = () => (
    <div className="space-y-8">
      {/* Referral Process */}
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4" style={{ color: "rgb(249 214 73)" }}>
          Quy Trình Hoàn Phí
        </h3>
        <div className="space-y-3 text-gray-300">
          <div className="flex items-start gap-3">
            <span className="text-amber-400 font-bold min-w-fit">Bước 1:</span>
            <span>F1 đăng ký qua link giới thiệu của F0</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-amber-400 font-bold min-w-fit">Bước 2:</span>
            <span>F1 nạp tiền và bắt đầu giao dịch (Spot và Futures)</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-amber-400 font-bold min-w-fit">Bước 3:</span>
            <span>Sàn thu phí giao dịch của F1</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-amber-400 font-bold min-w-fit">Bước 4:</span>
            <span>Hệ thống tự động tính hoàn phí cho F0 ( tối đa 15% hoặc 50% tùy loại tài khoản)</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-amber-400 font-bold min-w-fit">Bước 5:</span>
            <span>Hoàn phí được chuyển vào ví của F0 (Realtime hoặc định kỳ)</span>
          </div>
        </div>
      </div>

      {/* Important Note */}
      <div className="bg-red-900/20 border border-red-700/50 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-3" style={{ color: "rgb(249 214 73)" }}>
          ⚠️ Lưu Ý Quan Trọng
        </h3>
        <div className="space-y-2 text-gray-300">
          <div className="flex items-start gap-3">
            <span className="text-green-400 font-bold">✅</span>
            <span>F1 giao dịch → Sàn hoàn phí cho F0</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-red-400 font-bold">❌</span>
            <span>F0 giao dịch → F0 KHÔNG nhận hoàn phí</span>
          </div>
        </div>
      </div>

      {/* Regular Account Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold" style={{ color: "rgb(249 214 73)" }}>
          Tài Khoản Thường (15% Hoàn Phí)
        </h2>

        <Card className="bg-slate-900 border-slate-700 p-6">
          <h3 className="text-lg font-bold mb-4 text-white">Đặc Điểm</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Đối tượng: Tất cả người dùng thông thường</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Điều kiện: Hoàn thành KYC (Xác minh danh tính)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Tỷ lệ hoàn: Tối đa 15% tổng phí giao dịch của F1</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Thời gian chi trả: Hàng ngày lúc 2:00 AM UTC (9:00 AM giờ Việt Nam)</span>
            </li>
          </ul>
        </Card>

        <Card className="bg-slate-900 border-slate-700 p-6">
          <h3 className="text-lg font-bold mb-4 text-white">Cơ Chế Marketing - Tùy Chỉnh Tỷ Lệ Hoàn Phí</h3>
          <p className="text-gray-300 mb-4">
            Sàn cho phép F0 linh hoạt điều chỉnh tỷ lệ hoàn phí để tạo chiến lược marketing phù hợp. Tỷ lệ 15% là mức
            TỐI ĐA, nhưng F0 có quyền quyết định tỷ lệ thực tế mà mình muốn nhận.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="px-4 py-2 text-left text-amber-400">F0</th>
                  <th className="px-4 py-2 text-left text-amber-400">F1</th>
                  <th className="px-4 py-2 text-left text-amber-400">ví dụ: 100 USDT</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-slate-700/50">
                  <td className="px-4 py-2">15% (tối đa)</td>
                  <td className="px-4 py-2">0%</td>
                  <td className="px-4 py-2">F0 nhận: 15 USDT</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="px-4 py-2">10%</td>
                  <td className="px-4 py-2">5%</td>
                  <td className="px-4 py-2">F0 nhận: 10 USDT, F1 nhận: 5 USDT</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="px-4 py-2">8%</td>
                  <td className="px-4 py-2">7%</td>
                  <td className="px-4 py-2">F0 nhận: 8 USDT, F1 nhận: 7 USDT</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="px-4 py-2">5%</td>
                  <td className="px-4 py-2">10%</td>
                  <td className="px-4 py-2">F0 nhận: 5 USDT, F1 nhận: 10 USDT</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">0%</td>
                  <td className="px-4 py-2">15%</td>
                  <td className="px-4 py-2">F0 nhận: 0 USDT, F1 nhận: 15 USDT</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Agency Account Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold" style={{ color: "rgb(249 214 73)" }}>
          Tài Khoản Đại Lý (50% Hoàn Phí)
        </h2>

        <Card className="bg-slate-900 border-slate-700 p-6">
          <h3 className="text-lg font-bold mb-4 text-white">Đặc Điểm</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Đối tượng: Tài khoản đại lý chính thức ( liên hệ sàn AICEX)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Điều kiện: Hoàn thành KYC (Bắt buộc)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Đáp ứng yêu cầu của sàn (khối lượng giao dịch, số lượng F1, v.v.)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Được sàn phê duyệt và cấp quyền đại lý</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Tỷ lệ hoàn: Tối đa 50% tổng phí giao dịch của F1</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <span>Thời gian chi trả: Hàng ngày lúc 2:00 AM UTC (9:00 AM giờ Việt Nam)</span>
            </li>
          </ul>
        </Card>

        <Card className="bg-slate-900 border-slate-700 p-6">
          <h3 className="text-lg font-bold mb-4 text-white">Bảng Tính Nhanh - Tài Khoản Đại Lý (50%)</h3>
          <p className="text-gray-300 mb-4">
            Sàn cho phép F0 linh hoạt điều chỉnh tỷ lệ hoàn phí để tạo chiến lược marketing phù hợp. Tỷ lệ 50% là mức
            TỐI ĐA, nhưng F0 có quyền quyết định tỷ lệ thực tế mà mình muốn nhận.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="px-4 py-2 text-left text-amber-400">F0</th>
                  <th className="px-4 py-2 text-left text-amber-400">F1</th>
                  <th className="px-4 py-2 text-left text-amber-400">ví dụ: 100 USDT</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-slate-700/50  transition-colors">
                  <td className="px-4 py-2">50% (tối đa)</td>
                  <td className="px-4 py-2">0%</td>
                  <td className="px-4 py-2">F0 nhận: 50 USDT</td>
                </tr>
                <tr className="border-b border-slate-700/50  transition-colors">
                  <td className="px-4 py-2">40%</td>
                  <td className="px-4 py-2">10%</td>
                  <td className="px-4 py-2">F0 nhận: 40 USDT, F1 nhận: 10 USDT</td>
                </tr>
                <tr className="border-b border-slate-700/50 transition-colors">
                  <td className="px-4 py-2">30%</td>
                  <td className="px-4 py-2">20%</td>
                  <td className="px-4 py-2">F0 nhận: 30 USDT, F1 nhận: 20 USDT</td>
                </tr>
                <tr className="border-b border-slate-700/50  transition-colors">
                  <td className="px-4 py-2">20%</td>
                  <td className="px-4 py-2">30%</td>
                  <td className="px-4 py-2">F0 nhận: 20 USDT, F1 nhận: 30 USDT</td>
                </tr>
                <tr className="hover:border-amber-400 transition-colors">
                  <td className="px-4 py-2">0%</td>
                  <td className="px-4 py-2">50%</td>
                  <td className="px-4 py-2">F0 nhận: 0 USDT, F1 nhận: 50 USDT</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Comparison Table */}
      {/* <div className="space-y-4">
        <h2 className="text-2xl font-bold" style={{ color: "rgb(249 214 73)" }}>
          So Sánh Hai Loại Hoàn Phí
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-700">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-700">
                <th className="px-6 py-4 text-left font-semibold" style={{ color: "rgb(249 214 73)" }}>
                  Tiêu Chí
                </th>
                <th className="px-6 py-4 text-left font-semibold" style={{ color: "rgb(249 214 73)" }}>
                  Tài Khoản Thường
                </th>
                <th className="px-6 py-4 text-left font-semibold" style={{ color: "rgb(249 214 73)" }}>
                  Tài Khoản Đại Lý
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-700 bg-slate-900/30">
                <td className="px-6 py-4 font-semibold text-white">Tỷ lệ hoàn phí</td>
                <td className="px-6 py-4 text-gray-200">15%</td>
                <td className="px-6 py-4 text-gray-200">50%</td>
              </tr>
              <tr className="border-b border-slate-700 bg-slate-950">
                <td className="px-6 py-4 font-semibold text-white">Yêu cầu KYC</td>
                <td className="px-6 py-4 text-gray-200">✅ Bắt buộc</td>
                <td className="px-6 py-4 text-gray-200">✅ Bắt buộc</td>
              </tr>
              <tr className="border-b border-slate-700 bg-slate-900/30">
                <td className="px-6 py-4 font-semibold text-white">Điều kiện khác</td>
                <td className="px-6 py-4 text-gray-200">Không</td>
                <td className="px-6 py-4 text-gray-200">Có yêu cầu đặc biệt</td>
              </tr>
              <tr className="bg-slate-950">
                <td className="px-6 py-4 font-semibold text-white">Thời gian chi trả</td>
                <td className="px-6 py-4 text-gray-200">Hàng ngày 2:00 AM UTC</td>
                <td className="px-6 py-4 text-gray-200">Hàng ngày 2:00 AM UTC</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div> */}
    </div>
  )

  const BrokerContent = () => (
    <div className="space-y-8">
      {/* Note about fees */}
      {/* <div className="bg-amber-400/10 border border-amber-400/50 rounded-lg p-6">
        <p className="text-amber-400 font-semibold text-center">

        </p>
      </div> */}

      {/* VIP Tier Table */}
      <div className="space-y-4">
        <h2 className="text-xl md:text-2xl font-bold " style={{ color: "rgb(249 214 73)" }}>
          Cấp độ VIP và Hoa hồng từ F1
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-700">
          <table className="w-full bg-black">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-700">
                <th className="px-6 py-4 text-left font-semibold" style={{ color: "rgb(249 214 73)" }}>
                  Các Cấp VIP
                </th>
                <th className="px-6 py-4 text-left font-semibold" style={{ color: "rgb(249 214 73)" }}>
                  Hoa hồng từ lợi nhuận F1
                </th>
                <th className="px-6 py-4 text-left font-semibold" style={{ color: "rgb(249 214 73)" }}>
                  Tổng số dư từ các F1 tham gia Broker
                </th>
              </tr>
            </thead>
            <tbody>
              {vipTiers.map((tier, index) => (
                <tr
                  key={index}
                  className={`border-b border-slate-700 transition-colors hover:border-amber-400`}
                >
                  <td className="px-6 py-4 font-semibold text-white">{tier.level}</td>
                  <td className="px-6 py-4 text-gray-200">{tier.commission}</td>
                  <td className="px-6 py-4 text-gray-200">{tier.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* How to Participate */}
      <div className="space-y-4">
        <h2 className="text-xl md:text-2xl font-bold" style={{ color: "rgb(249 214 73)" }}>
          Cách Thức Tham Gia Broker
        </h2>
        <Card className="bg-slate-900 border-slate-700 p-6">
          <div className="space-y-4 text-gray-300">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-slate-950 font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">NẠP USDT</h4>
                <p className="text-sm">Nạp USDT vào Ví Giao dịch của bạn. Đây là cổng thanh khoản đầu vào tiêu chuẩn.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-slate-950 font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">MUA AIEX</h4>
                <p className="text-sm">Sử dụng USDT từ Ví Giao dịch để mua Token AIEX trên Spot của chúng tôi. AIEX là token tiện ích trung tâm, cung cấp quyền truy cập vào hệ sinh thái.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-slate-950 font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">HOÁN ĐỔI SANG USDI</h4>
                <p className="text-sm">Hoán đổi (Swap) Token AIEX của bạn sang USDI. USDI là điểm thưởng từ sàn giao dịch Aicex được dùng cho mọi hoạt động đầu tư.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-slate-950 font-bold">
                4
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">ĐẦU TƯ & NHẬN LỢI NHUẬN</h4>
                <p className="text-sm">Sử dụng USDI để đầu tư vào các Gói Broker. Lợi nhuận sẽ được hạch toán và trả về Ví của bạn bằng USDI.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-slate-950 font-bold">
                5
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">RÚT LỢI NHUẬN</h4>
                <p className="text-sm">Thực hiện quy trình rút tiền: Hoán đổi USDI sang AIEX, sau đó hoán đổi AIEX sang USDT và rút về ví bên ngoài của bạn.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Referral System */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold" style={{ color: "rgb(249 214 73)" }}>
          Hệ Thống Hoa Hồng Referrals
        </h2>
        <Card className="bg-slate-900 border-slate-700 p-6">
          <p className="text-gray-300 mb-6">
            Khi bạn giới thiệu người khác tham gia Broker, hệ thống sẽ tự động ghi nhận cấp bậc theo cấu trúc:
          </p>
          <div className="space-y-4">
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="text-center mb-3">
                <span className="text-amber-400 font-bold text-lg">F0 → F1</span>
              </div>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start gap-3">
                  <span className="text-amber-400 font-bold">F0 → F1:</span>
                  <span>Nhận tối đa 20% tổng lợi nhuận của F1</span>
                </div>
                {/* <div className="flex items-start gap-3">
                  <span className="text-amber-400 font-bold">F0 → F2:</span>
                  <span>Nhận tối đa 10% tổng lợi nhuận của F2</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-amber-400 font-bold">F1 → F2:</span>
                  <span>F1 đóng vai trò là F0 của F2, nên F1 vẫn sẽ nhận được tối đa 20% từ F2</span>
                </div> */}
              </div>
            </div>
            <p className="text-gray-400 text-sm italic">
              F2: Coming soon
            </p>
          </div>
        </Card>
      </div>

      {/* Key Benefits */}
      <h3 className="text-2xl font-bold mb-6" style={{ color: "rgb(249 214 73)" }}>
        Lợi Ích Chính
      </h3>
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-8">

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2 bg-slate-800 p-4 rounded-lg hover:bg-slate-700 transition-colors">
            <div className="text-amber-400 text-3xl font-bold text-center">💰</div>
            <h4 className="font-semibold text-white text-center">Hoa Hồng Cao</h4>
            <p className="text-gray-400 text-sm text-center">Nhận tới 20% lợi nhuận từ F1 và 10% từ F2</p>
          </div>
          <div className="flex flex-col gap-2 bg-slate-800 p-4 rounded-lg hover:bg-slate-700 transition-colors">
            <div className="text-amber-400 text-3xl font-bold text-center">⚡</div>
            <h4 className="font-semibold text-white text-center">Rút Tiền Nhanh</h4>
            <p className="text-gray-400 text-sm text-center">Quy trình rút tiền: USDI → AIEX → USDT ( thủ công )</p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="w-full bg-slate-950 text-white py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Header />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full h-[50px] grid-cols-2 bg-slate-900 border border-slate-700 mb-8 ">
            <TabsTrigger
              value="Spot & Futures"
              className="data-[state=active]:bg-amber-400 data-[state=active]:text-slate-950 text-gray-300 text-[20px]"
            >
              Spot & Futures
            </TabsTrigger>
            <TabsTrigger
              value="broker"
              className="data-[state=active]:bg-amber-400 data-[state=active]:text-slate-950 text-gray-300 text-[20px]"
            >
              Broker
            </TabsTrigger>
          </TabsList>

          <TabsContent value="Spot & Futures" className="space-y-8">
            <SpotFuturesContent />
          </TabsContent>

          <TabsContent value="broker" className="space-y-8">
            <BrokerContent />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
