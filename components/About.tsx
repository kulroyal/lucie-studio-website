import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="overflow-hidden rounded-2xl">
            <img 
              src="https://picsum.photos/seed/studio-team/800/1000" 
              alt="Đội ngũ LUCIE STUDIO"
              className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="text-left glass-ui p-8 md:p-12">
            <h2 className="text-4xl md:text-5xl font-serif-display font-semibold text-slate-100 mb-6">
              Thổi Hồn Vào Từng Khoảnh Khắc
            </h2>
            <p className="text-slate-300 mb-4 leading-relaxed">
              LUCIE STUDIO được hình thành từ mong muốn kết hợp nghệ thuật và kể chuyện. Chúng tôi tin rằng mỗi khung hình, dù là tĩnh hay động, đều có tiềm năng kể một câu chuyện sâu sắc. Phương pháp của chúng tôi là hợp tác, sự thực hiện của chúng tôi là tỉ mỉ, và mục tiêu của chúng tôi là tạo ra những di sản hình ảnh tồn tại mãi với thời gian.
            </p>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Với kinh nghiệm nhiều năm trong ngành, chúng tôi đã trau dồi tay nghề không chỉ để đáp ứng mà còn vượt qua sự mong đợi. Chúng tôi không chỉ là những nhiếp ảnh gia và nhà quay phim; chúng tôi là những người kể chuyện bằng hình ảnh, tận tâm ghi lại bản chất của những khoảnh khắc quan trọng nhất của bạn.
            </p>
            <a href="#contact" className="inline-block bg-white/10 border border-white/20 text-slate-200 py-3 px-8 rounded-lg hover:bg-white hover:text-black transition-all duration-300 font-medium tracking-wider uppercase text-sm backdrop-blur-sm">
              Liên Hệ Ngay
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;