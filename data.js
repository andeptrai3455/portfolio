export function content(t) {
  const jobs = [
    [
      "11/2023 — " + t("Present", "Hiện tại"),
      "AvePoint",
      "Software Developer",
      t(
        "I own a frontend module and coordinate four people on a vessel management platform with over 60 contributors across Da Nang, Hanoi and China. I plan tasks, estimate work, onboard teammates and help other modules resolve technical issues.",
        "Mình phụ trách một module frontend và điều phối nhóm 4 người trong dự án quản lý tàu với hơn 60 thành viên tại Đà Nẵng, Hà Nội và Trung Quốc. Mình chia việc, ước lượng thời gian, hướng dẫn thành viên mới và hỗ trợ các nhóm xử lý vấn đề kỹ thuật.",
      ),
    ],
    [
      "02/2022 — 10/2023",
      "Monstarlab",
      t("Intern → Frontend Developer", "Thực tập sinh → Frontend Developer"),
      t(
        "I joined as an intern and stayed on as a frontend developer, contributing to smaller projects and learning to ship features as part of a team.",
        "Mình bắt đầu với kỳ thực tập và tiếp tục làm Frontend Developer, tham gia các dự án nhỏ và học cách phối hợp với nhóm để đưa tính năng đến người dùng.",
      ),
    ],
    [
      "2018 — 2022",
      t("Duy Tan University", "Đại học Duy Tân"),
      t("Bachelor of Software Engineering", "Cử nhân Công nghệ phần mềm"),
      "",
    ],
  ];
  const projects = [
    [
      "Chăm Con",
      "React · TypeScript · Supabase",
      t(
        "My wife and I wanted a shared place to prepare for our baby. I built a mobile web app where we can follow each week of pregnancy, plan checkups and leave voice recordings for each other.",
        "Hai vợ chồng mình muốn cùng chuẩn bị đón con. Mình làm ứng dụng này để cả hai có thể theo dõi từng tuần thai, sắp xếp lịch khám và lưu lại lời nhắn bằng giọng nói.",
      ),
      t("Two phones, one timeline", "Hai điện thoại, một dòng thời gian"),
      t(
        "Each device keeps a local copy. When one parent changes a checklist item, Supabase signals the other phone to fetch updates. Edits merge item by item, so writing a note does not overwrite a new appointment. If both edit the same item, the latest change wins.",
        "Mỗi máy lưu một bản dữ liệu. Khi ba hoặc mẹ đánh dấu một việc đã làm, Supabase báo cho máy kia tải thay đổi. Ứng dụng gộp từng mục nên việc viết lời nhắn không ghi đè lịch khám vừa thêm. Với cùng một mục, thay đổi mới nhất được giữ lại.",
      ),
      [
        [
          t("Open app · Sign-in required", "Mở ứng dụng · Cần đăng nhập"),
          "https://app-cham-con.vercel.app/#/",
        ],
      ],
    ],
    [
      "Rì Rào & Rạn San Hô",
      "React · TypeScript · Supabase",
      t(
        "Two seaside stays in Tam Tiến each needed a website with its own identity. I built separate frontends and a shared administration portal.",
        "Hai cơ sở lưu trú ở Tam Tiến cần hai website có bản sắc riêng. Mình xây dựng hai giao diện độc lập và một trang quản trị chung.",
      ),
      t(
        "One dashboard, different permissions",
        "Một trang quản trị, nhiều quyền truy cập",
      ),
      t(
        "Property owners manage rooms, rates, bookings, photos and services for their own property. A super admin can manage both properties. Changes flow through Supabase to the corresponding public site.",
        "Mỗi chủ nhà quản lý phòng, giá, đặt chỗ, ảnh và dịch vụ của cơ sở mình. Quản trị viên cấp cao có quyền quản lý cả hai. Dữ liệu được cập nhật qua Supabase tới đúng website.",
      ),
      [
        ["Rì Rào Home", "https://homestay-ri-rao.vercel.app/"],
        ["Villa Rạn San Hô", "https://villa-ran-san-ho.vercel.app/"],
      ],
    ],
    [
      t("Vessel management", "Hệ thống quản lý tàu"),
      "Enterprise · React · AvePoint",
      t(
        "I work across several modules, from vessel registration and name changes to promotion management. Three teams collaborate on the same platform.",
        "Mình tham gia nhiều module, từ đăng ký và đổi tên tàu đến quản lý chương trình khuyến mãi. Ba nhóm cùng phát triển một nền tảng.",
      ),
      t("Owning a module", "Phụ trách một module"),
      jobs[0][3],
      [],
    ],
  ];
  const posts = [
    [
      "React",
      t(
        "What makes a component render again?",
        "Khi nào component render lại?",
      ),
      t(
        "Imagine a search box above a long list. Every keystroke updates state. If the parent owns that state, React can call every row component again, even when the browser only needs to change a single text node.",
        "Hãy hình dung ô tìm kiếm nằm trên một danh sách dài. Mỗi lần gõ cập nhật state của component cha. React có thể gọi lại từng hàng dù trình duyệt chỉ cần đổi một đoạn văn bản.",
      ),
      t(
        "Try moving the draft query into the search box and committing it on submit. Compare both versions in React Profiler. For live search, keep the query live and measure the filtering cost separately from rendering the rows.",
        "Thử giữ từ khóa tạm trong ô tìm kiếm và chỉ cập nhật danh sách khi gửi. So sánh hai phiên bản trong React Profiler. Nếu cần tìm tức thì, hãy đo riêng chi phí lọc và chi phí render danh sách.",
      ),
    ],
    [
      "Architecture",
      t("Where should shared code live?", "Đặt mã dùng chung ở đâu?"),
      t(
        "A vessel registration form and a rename form both need a name field. That is a good reason to share the input. It is a weaker reason to share the validation rules.",
        "Đăng ký tàu và đổi tên tàu đều cần ô nhập tên. Ta có thể dùng chung ô nhập, nhưng quy tắc kiểm tra ở hai luồng có thể khác nhau.",
      ),
      t(
        "Keep domain rules near each workflow. Extract the field once you can describe its behavior without naming either workflow. A useful test is whether a change to registration could surprise the rename screen.",
        "Giữ quy tắc gần từng nghiệp vụ. Tách ô nhập khi có thể mô tả hành vi của nó mà không cần nhắc tên luồng nào. Hãy thử hỏi liệu sửa đăng ký có làm màn đổi tên thay đổi ngoài dự kiến không.",
      ),
    ],
    [
      "State",
      t("Redux Toolkit or Zustand?", "Redux Toolkit hay Zustand?"),
      t(
        "Consider a booking editor. Its open tab belongs in local state. Shared filters might fit a small Zustand store. The list of bookings already has a source of truth on the server.",
        "Trong màn hình đặt phòng, tab đang mở có thể dùng state cục bộ. Bộ lọc dùng chung có thể đặt ở Zustand. Danh sách đặt phòng có nguồn dữ liệu chính trên máy chủ.",
      ),
      t(
        "If you already use Redux Toolkit, RTK Query can handle cache invalidation after a booking changes. With either library, subscribe to the smallest useful slice and avoid keeping two editable copies of the same booking.",
        "Nếu đã dùng Redux Toolkit, RTK Query có thể làm mới bộ nhớ đệm sau khi sửa đặt phòng. Với cả hai thư viện, chỉ theo dõi phần dữ liệu cần thiết và tránh duy trì hai bản cùng chỉnh sửa của một đơn.",
      ),
    ],
    [
      "UX",
      t("When a save request fails", "Khi thao tác lưu gặp lỗi"),
      t(
        "A user edits room rates and presses Save. The connection drops. Clearing the form at this point destroys their work, and retrying blindly risks duplicating a request.",
        "Người dùng sửa giá phòng rồi nhấn Lưu. Kết nối bị ngắt. Xóa form lúc này sẽ làm mất công sức nhập liệu, còn gửi lại ngay có thể tạo yêu cầu trùng.",
      ),
      t(
        "Keep the draft visible. Show which values are pending, protect creates with an idempotency key on the server, and check the saved version before retrying an update. Test by going offline in DevTools.",
        "Giữ bản nháp trên màn hình. Đánh dấu giá trị đang chờ, dùng khóa chống trùng phía máy chủ khi tạo mới và kiểm tra phiên bản trước khi cập nhật lại. Thử ngắt mạng bằng DevTools.",
      ),
    ],
    [
      "PWA",
      t("Two parents, two devices", "Khi ba mẹ dùng hai thiết bị"),
      projects[0][2],
      projects[0][4],
    ],
    [
      "Teamwork",
      t("Making a task easier to hand over", "Cách bàn giao một đầu việc"),
      t(
        "“Finish the form” leaves a teammate guessing. A more useful task names the user, the action and the visible result, including what happens after an error.",
        "“Làm xong form” khiến đồng đội phải đoán. Một đầu việc rõ ràng cần nêu người dùng, thao tác và kết quả nhìn thấy được, kể cả khi có lỗi.",
      ),
      t(
        "For a name change, list the initial value, permitted edits, confirmation state and cancellation behavior. Ask the next developer to describe their first test. Different answers reveal missing decisions.",
        "Với chức năng đổi tên, ghi rõ giá trị ban đầu, quyền sửa, trạng thái xác nhận và hành vi khi hủy. Hỏi người nhận việc sẽ kiểm thử gì đầu tiên. Khác biệt trong câu trả lời giúp tìm phần còn mơ hồ.",
      ),
    ],
  ];
  return { jobs, projects, posts };
}
