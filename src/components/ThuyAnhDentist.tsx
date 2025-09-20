import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Calendar,
  User,
  MessageCircle,
  Shield,
  Award,
  Heart,
  Star,
  ChevronRight,
  Menu,
  Stethoscope,
  Smile
} from 'lucide-react';

// Header Component with Figma design system
const Header = () => (
  <header className="bg-white border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
            <Heart className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Thuỷ Anh Dentist</h1>
            <p className="text-sm text-gray-500">Nha khoa chuyên nghiệp</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <a href="#home" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Trang chủ</a>
          <a href="#services" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Dịch vụ</a>
          <a href="#about" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Giới thiệu</a>
          <a href="#doctors" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Bác sĩ</a>
          <a href="#contact" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Liên hệ</a>
        </nav>

        {/* Action buttons */}
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <Phone className="w-4 h-4 mr-2" />
            Hotline
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <Calendar className="w-4 h-4 mr-2" />
            Đặt lịch hẹn
          </Button>
          <Button variant="ghost" size="sm" className="lg:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  </header>
);

// Footer Component with Figma design system
const Footer = () => (
  <footer className="bg-gray-900 text-white">
    <div className="max-w-7xl mx-auto px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="md:col-span-1">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold">Thuỷ Anh Dentist</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Chuyên cung cấp dịch vụ nha khoa chất lượng cao với đội ngũ bác sĩ giàu kinh nghiệm và trang thiết bị hiện đại.
          </p>
          <div className="flex space-x-4">
            <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors cursor-pointer">
              <Phone className="w-4 h-4" />
            </div>
            <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors cursor-pointer">
              <Mail className="w-4 h-4" />
            </div>
            <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors cursor-pointer">
              <MapPin className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Dịch vụ</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Nha khoa tổng quát</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Nha khoa thẩm mỹ</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Chỉnh nha</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Cấy ghép implant</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Tẩy trắng răng</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Thông tin liên hệ</h4>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <p className="text-white text-sm font-medium">Hotline</p>
                <p className="text-gray-400 text-sm">0123 456 789</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <p className="text-white text-sm font-medium">Email</p>
                <p className="text-gray-400 text-sm">info@thuyanhdentist.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <p className="text-white text-sm font-medium">Địa chỉ</p>
                <p className="text-gray-400 text-sm">123 Đường ABC, Quận 1, TP.HCM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Giờ làm việc</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-white text-sm font-medium">Thứ 2 - Thứ 6</p>
                <p className="text-gray-400 text-sm">8:00 - 20:00</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-white text-sm font-medium">Thứ 7</p>
                <p className="text-gray-400 text-sm">8:00 - 18:00</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-white text-sm font-medium">Chủ nhật</p>
                <p className="text-gray-400 text-sm">8:00 - 16:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-800 mt-12 pt-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">&copy; 2025 Thuỷ Anh Dentist. Tất cả quyền được bảo lưu.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Chính sách bảo mật</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

// Form Field Component Props Interface
interface FormFieldProps {
  label: string;
  type: string;
  placeholder: string;
  name: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

// Form Field Component
const FormField: React.FC<FormFieldProps> = ({ label, type, placeholder, name, required = false, value, onChange }) => (
  <div className="space-y-2">
    <Label htmlFor={name} className="text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </Label>
    {type === 'textarea' ? (
      <Textarea
        id={name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full"
        rows={4}
      />
    ) : (
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full"
        required={required}
      />
    )}
  </div>
);

// Service Interface
interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  price: string;
}


// Form Data Interface
interface FormData {
  fullName: string;
  email: string;
  phone: string;
  appointmentDate: string;
  service: string;
  message: string;
}

// Main Component
const ThuyAnhDentist: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    appointmentDate: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  // Services data matching Figma design
  const services: Service[] = [
    {
      id: 1,
      title: "Nha khoa tổng quát",
      description: "Khám và điều trị các vấn đề răng miệng cơ bản với trang thiết bị hiện đại",
      icon: <Stethoscope className="w-8 h-8 text-green-600" />,
      price: "Từ 200.000 VNĐ"
    },
    {
      id: 2,
      title: "Nha khoa thẩm mỹ",
      description: "Tẩy trắng răng, bọc răng sứ, dán veneer cho nụ cười hoàn hảo",
      icon: <Smile className="w-8 h-8 text-green-600" />,
      price: "Từ 1.500.000 VNĐ"
    },
    {
      id: 3,
      title: "Chỉnh nha",
      description: "Niềng răng, chỉnh nha cho mọi lứa tuổi với công nghệ tiên tiến",
      icon: <Stethoscope className="w-8 h-8 text-green-600" />,
      price: "Từ 15.000.000 VNĐ"
    },
    {
      id: 4,
      title: "Cấy ghép implant",
      description: "Thay thế răng mất bằng implant chất lượng cao, bền vững",
      icon: <Heart className="w-8 h-8 text-green-600" />,
      price: "Từ 8.000.000 VNĐ"
    }
  ];

  const doctors = [
    {
      id: 1,
      name: "BS. Trần Phụng Phi",
      specialty: "Chuyên khoa chỉnh nha",
      experience: "15 năm kinh nghiệm",
      image: "/api/placeholder/150/150",
      rating: 5
    },
    {
      id: 2,
      name: "BS. Nguyễn Huy Hoàng",
      specialty: "Chuyên khoa implant",
      experience: "12 năm kinh nghiệm",
      image: "/api/placeholder/150/150",
      rating: 5
    },
    {
      id: 3,
      name: "BS. Lê Thị Minh",
      specialty: "Nha khoa thẩm mỹ",
      experience: "10 năm kinh nghiệm",
      image: "/api/placeholder/150/150",
      rating: 5
    }
  ];

  const stats = [
    { number: "500+", label: "Khách hàng hài lòng" },
    { number: "10+", label: "Năm kinh nghiệm" },
    { number: "1000+", label: "Ca điều trị thành công" },
    { number: "5★", label: "Đánh giá trung bình" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main>
        {/* Hero Section */}
        <section id="home" className="bg-gradient-to-br from-green-50 to-green-100 py-20">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  Nụ cười khỏe mạnh, 
                  <span className="text-green-600"> tự tin</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Chăm sóc răng miệng chuyên nghiệp với đội ngũ bác sĩ giàu kinh nghiệm và trang thiết bị hiện đại nhất.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4">
                    <Calendar className="w-5 h-5 mr-2" />
                    Đặt lịch hẹn ngay
                  </Button>
                  <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-4">
                    <Phone className="w-5 h-5 mr-2" />
                    Gọi tư vấn
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-xl">
                  <div className="grid grid-cols-2 gap-6">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-3xl font-bold text-green-600 mb-2">{stat.number}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Dịch vụ nha khoa chuyên nghiệp
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Chúng tôi cung cấp đầy đủ các dịch vụ nha khoa từ cơ bản đến nâng cao với chất lượng hàng đầu
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service) => (
                <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-100 transition-colors">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl font-semibold text-gray-900">{service.title}</CardTitle>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-lg font-semibold text-green-600 mb-6">
                      {service.price}
                    </p>
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                      Tìm hiểu thêm
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Tại sao chọn Thuỷ Anh Dentist?
                </h2>
                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Đội ngũ bác sĩ chuyên nghiệp
                      </h3>
                      <p className="text-gray-600">
                        Với hơn 10 năm kinh nghiệm trong lĩnh vực nha khoa, được đào tạo chuyên sâu tại các trường đại học hàng đầu.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Thiết bị hiện đại
                      </h3>
                      <p className="text-gray-600">
                        Đầu tư trang thiết bị nha khoa tiên tiến nhất, đảm bảo quá trình điều trị an toàn và hiệu quả.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Heart className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Chăm sóc tận tâm
                      </h3>
                      <p className="text-gray-600">
                        Luôn đặt sức khỏe và sự hài lòng của khách hàng lên hàng đầu với dịch vụ chăm sóc chu đáo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-6">Thành tựu của chúng tôi</h3>
                  <div className="grid grid-cols-2 gap-6">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-3xl font-bold mb-2">{stat.number}</div>
                        <div className="text-green-100 text-sm">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Doctors Section */}
        <section id="doctors" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Đội ngũ bác sĩ chuyên nghiệp
              </h2>
              <p className="text-xl text-gray-600">
                Các bác sĩ giàu kinh nghiệm, được đào tạo chuyên sâu
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {doctors.map((doctor) => (
                <Card key={doctor.id} className="text-center group hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                        <User className="w-16 h-16 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-xl font-semibold text-gray-900">{doctor.name}</CardTitle>
                    <CardDescription className="text-green-600 font-medium">{doctor.specialty}</CardDescription>
                    <p className="text-gray-600 text-sm">{doctor.experience}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-center space-x-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-600 hover:text-white">
                      Xem hồ sơ
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Đặt lịch hẹn tư vấn
                </h2>
                <p className="text-xl text-gray-600">
                  Điền thông tin để chúng tôi có thể liên hệ và tư vấn cho bạn
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <FormField
                      label="Họ và tên"
                      type="text"
                      placeholder="Nhập họ và tên của bạn"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                    />
                    <FormField
                      label="Email"
                      type="email"
                      placeholder="Nhập địa chỉ email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                    <FormField
                      label="Số điện thoại"
                      type="tel"
                      placeholder="Nhập số điện thoại"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                    <FormField
                      label="Ngày hẹn mong muốn"
                      type="date"
                      placeholder=""
                      name="appointmentDate"
                      value={formData.appointmentDate}
                      onChange={handleInputChange}
                    />
                    <div className="space-y-2">
                      <Label htmlFor="service" className="text-sm font-medium text-gray-700">
                        Dịch vụ quan tâm
                      </Label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">Chọn dịch vụ</option>
                        <option value="general">Nha khoa tổng quát</option>
                        <option value="cosmetic">Nha khoa thẩm mỹ</option>
                        <option value="orthodontics">Chỉnh nha</option>
                        <option value="implant">Cấy ghép implant</option>
                      </select>
                    </div>
                    <FormField
                      label="Ghi chú thêm"
                      type="textarea"
                      placeholder="Mô tả thêm về tình trạng răng miệng hoặc yêu cầu đặc biệt"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                    />
                    <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-3">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Gửi yêu cầu đặt lịch
                    </Button>
                  </form>
                </div>

                <div className="space-y-8">
                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center text-lg">
                        <Phone className="w-5 h-5 mr-2 text-green-600" />
                        Thông tin liên hệ
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-gray-500" />
                        <span className="text-gray-700">0123 456 789</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-gray-500" />
                        <span className="text-gray-700">info@thuyanhdentist.com</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-gray-500" />
                        <span className="text-gray-700">123 Đường ABC, Quận 1, TP.HCM</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center text-lg">
                        <Clock className="w-5 h-5 mr-2 text-green-600" />
                        Giờ làm việc
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Thứ 2 - Thứ 6</span>
                        <span className="font-medium text-gray-900">8:00 - 20:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Thứ 7</span>
                        <span className="font-medium text-gray-900">8:00 - 18:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Chủ nhật</span>
                        <span className="font-medium text-gray-900">8:00 - 16:00</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ThuyAnhDentist;