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
    {
      id: "ocean",
      title: t("Vessel management", "Quản lý tàu"),
      tag: t(
        "AvePoint  ·  Enterprise software",
        "AvePoint  ·  Phần mềm doanh nghiệp",
      ),
      tech: "AvePoint  ·  React  ·  SharePoint",
      intro: t(
        "I lead a four-person frontend module on a platform built by over 60 people across three locations.",
        "Mình phụ trách một module với nhóm 4 người trong dự án có hơn 60 thành viên tại Việt Nam và Trung Quốc.",
      ),
      body: t(
        "A vessel can change names during its lifetime. Registration and renaming both involve a name, yet only one starts with an existing vessel. I work on the interfaces that take people through these different workflows.",
        "Một con tàu có thể đổi tên sau khi đăng ký. Cùng là nhập tên tàu, ở luồng đăng ký người dùng bắt đầu với hồ sơ mới, còn ở luồng đổi tên họ cần biết chính xác mình đang sửa hồ sơ nào. Đó là hai trong số những nghiệp vụ mình làm ở AvePoint.",
      ),
      chapters: [
        [
          t("From a rule to a screen", "Từ nghiệp vụ đến giao diện"),
          t(
            "I work across registration, name changes and promotions. For each flow, I map out what people need to see, what they can edit and how the screen should respond when they save. I build the frontend with React and also pick up small backend tasks.",
            "Mình làm frontend bằng React cho các luồng đăng ký, đổi tên tàu và quản lý chương trình khuyến mãi. Khi nhận một yêu cầu, mình tách ra những gì người dùng cần thấy, trường nào được sửa và giao diện phản hồi thế nào sau khi lưu. Đôi lúc mình nhận thêm đầu việc nhỏ ở backend để hiểu rõ hơn cách dữ liệu đi qua hệ thống.",
          ),
        ],
        [
          t("Coordinating the module", "Điều phối nhóm 4 người"),
          t(
            "I estimate and divide work, report progress and help new teammates get up to speed. The project spans Da Nang, Hanoi and China. When a change crosses module boundaries, I work with the other teams to resolve technical issues.",
            "Mình ước lượng thời gian, chia việc, báo cáo tiến độ và hướng dẫn thành viên mới. Dự án có ba nhóm ở Đà Nẵng, Hà Nội và Trung Quốc. Khi một thay đổi liên quan đến nhiều module, mình cùng các nhóm khác tìm nguyên nhân và tháo gỡ vấn đề kỹ thuật.",
          ),
        ],
      ],
      links: [],
    },
    {
      id: "family",
      title: "Chăm Con",
      tag: t("Personal project  ·  Web app", "Dự án cá nhân  ·  Ứng dụng web"),
      tech: "React · TypeScript · Supabase",
      intro: t(
        "A shared space for my wife and me to follow the pregnancy, plan checkups and split daily tasks.",
        "Ứng dụng mình viết cho hai vợ chồng để cùng theo dõi thai kỳ, chia việc và lưu lại những lời nhắn cho con.",
      ),
      body: t(
        "My wife and I wanted one place to see what was happening each week of the pregnancy. I built a mobile web app where we can follow each week, plan checkups and leave voice recordings for our baby.",
        "Hai vợ chồng mình muốn cùng biết mỗi tuần thai con phát triển thế nào, lần khám tiếp theo là khi nào và còn việc gì cần chuẩn bị. Mình viết Chăm Con để cả ba lẫn mẹ đều có thể theo dõi ngay trên điện thoại.",
      ),
      chapters: [
        [
          t("Who is doing what?", "Hôm nay ba làm gì, mẹ làm gì?"),
          t(
            "Dad and Mom each have a role and share a checklist. One parent can arrange the next checkup while the other adds a voice note. Both can see which tasks are still open.",
            "Ba và mẹ có vai trò riêng và cùng cập nhật một danh sách. Chẳng hạn, ba có thể đánh dấu đã đặt lịch khám trong khi mẹ ghi âm lời nhắn cho bé. Mở ứng dụng lên, cả hai đều biết việc nào còn chờ.",
          ),
        ],
        [
          t("Two phones, one timeline", "Hai điện thoại, một dòng thời gian"),
          t(
            "Each device keeps a local copy. Supabase signals the other phone to fetch changes. Updates merge item by item, so writing a note does not overwrite a new appointment. When both people edit the same item, the latest change wins.",
            "Mỗi máy lưu một bản dữ liệu. Khi có thay đổi, Supabase báo cho máy kia tải cập nhật. Ứng dụng gộp từng mục để lời nhắn mới không ghi đè lịch khám vừa thêm. Nếu cả hai cùng sửa một mục, ứng dụng giữ thay đổi mới nhất.",
          ),
        ],
      ],
      links: [
        [
          t("Open app · Sign-in required", "Mở ứng dụng · Cần đăng nhập"),
          "https://app-cham-con.vercel.app/#/",
        ],
      ],
    },
    ...[
      {
        id: "rirao",
        title: "Rì Rào Home",
        url: "https://homestay-ri-rao.vercel.app/",
        intro: t(
          "A seaside homestay website that helps guests explore rooms and plan their stay.",
          "Website homestay ven biển, giúp khách tìm hiểu phòng nghỉ và chuẩn bị cho chuyến đi.",
        ),
        body: t(
          "I built this independent React and TypeScript website for a homestay. Owners update rooms, rates, photos and services through a shared administration portal connected to Supabase.",
          "Mình tự xây dựng website React và TypeScript cho homestay, phục vụ nhu cầu giới thiệu phòng nghỉ, hình ảnh và dịch vụ. Chủ nhà cập nhật nội dung qua trang quản trị chung kết nối Supabase.",
        ),
      },
      {
        id: "stays",
        title: "Villa Rạn San Hô",
        url: "https://villa-ran-san-ho.vercel.app/",
        intro: t(
          "A dedicated villa website with its own identity and owner-managed accommodation content.",
          "Website riêng cho villa, giới thiệu không gian lưu trú và nội dung do chủ nhà tự quản lý.",
        ),
        body: t(
          "A separate frontend and codebase for Villa Rạn San Hô. It shares administration infrastructure with Rì Rào while keeping each owner’s content and permissions scoped to their own property.",
          "Giao diện và mã nguồn riêng cho Villa Rạn San Hô. Website dùng chung hạ tầng quản trị với Rì Rào, mỗi chủ nhà có quyền quản lý đúng cơ sở của mình.",
        ),
      },
    ].map(({ id, title, url, intro, body }) => ({
      id,
      title,
      intro,
      body,
      tag: t("Personal project · Hospitality", "Dự án cá nhân · Lưu trú"),
      tech: "React · TypeScript · Supabase",
      chapters: [
        [
          t("My contribution", "Phần mình thực hiện"),
          t(
            "Built the frontend, integrated Supabase and connected the site to a shared admin portal. Property owners manage their own rooms, rates, bookings, images and services. I maintain administrator access across both properties.",
            "Xây dựng frontend, tích hợp Supabase và kết nối trang quản trị chung. Chủ nhà quản lý phòng, giá, đặt chỗ, ảnh và dịch vụ của cơ sở mình. Mình giữ quyền quản trị cao nhất trên cả hai cơ sở.",
          ),
        ],
      ],
      links: [[title, url]],
    })),
  ];
  const skills = [
    [
      "React & TypeScript",
      t(
        "My day-to-day focus is React. I break screens into components, keep form state close to the fields and choose a shared store when several views need the same data.",
        "React là công cụ mình dùng hằng ngày. Mình chia giao diện thành component, giữ trạng thái nhập liệu gần form và dùng store khi nhiều màn hình cần chia sẻ dữ liệu.",
      ),
      "React, TypeScript, JavaScript, Redux, Redux Toolkit, Zustand",
    ],
    [
      t("Design systems & CSS", "Thư viện UI & CSS"),
      t(
        "I work from Figma designs and adapt existing UI libraries to the product. A data-heavy enterprise form and a mobile checklist call for different layouts and touch targets.",
        "Mình triển khai thiết kế từ Figma và tùy chỉnh component có sẵn theo từng sản phẩm. Với form nghiệp vụ mình chú ý cách nhóm trường, còn với ứng dụng trên điện thoại mình ưu tiên vùng chạm và khả năng đọc nhanh.",
      ),
      "Ant Design, Material UI, Fluent UI, SCSS, Tailwind CSS, CSS Modules, Styled Components",
    ],
    [
      t("Microsoft integrations", "Tích hợp Microsoft"),
      t(
        "At AvePoint, I work on React interfaces in SharePoint. I’ve also used these tools for integrations and workflows across projects.",
        "Ở AvePoint, mình làm giao diện React trên SharePoint. Tùy yêu cầu từng dự án, mình đã làm việc với các công cụ tích hợp và tự động hóa trong hệ sinh thái Microsoft.",
      ),
      "SharePoint, SPFx, Microsoft Graph, Teams, Power Apps, Power Automate, Azure",
    ],
    [
      t("Data & deployment", "Dữ liệu & triển khai"),
      t(
        "I use my own projects to learn how the pieces behind the UI fit together. I’ve used Supabase and Firebase with AI assistance, deployed on Vercel and worked on small tasks in C#.",
        "Mình học thêm về dữ liệu và phân quyền qua các sản phẩm cá nhân. Mình đã dùng Supabase và Firebase với sự hỗ trợ của AI, triển khai trên Vercel và làm một số đầu việc C# ở mức cơ bản.",
      ),
      "Supabase, Firebase, Vercel, C#",
    ],
    [
      t("Working with a team", "Phối hợp nhóm"),
      t(
        "I estimate and assign work, support new teammates and communicate progress across Da Nang, Hanoi and China. I also help other modules investigate frontend issues.",
        "Mình chia yêu cầu thành đầu việc, ước lượng thời gian, phân công và báo cáo tiến độ. Ngoài module của mình, mình cũng hỗ trợ thành viên mới và cùng các nhóm khác xử lý lỗi giao diện.",
      ),
      "Git, Jira, Figma, AI tools",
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
      t(
        "Record a baseline in the Profiler. Type three letters, select a commit and inspect the rows. Then try an unrelated state change, such as expanding the search help. If that still renders the list, consider moving the help state down before adding memoization.",
        "Ghi lại một lượt trong Profiler. Gõ ba ký tự, chọn một lần commit và xem các hàng nào được gọi lại. Sau đó thử một việc không liên quan đến dữ liệu, chẳng hạn mở gợi ý tìm kiếm. Nếu cả danh sách vẫn render, hãy thử đưa state đóng mở gợi ý về đúng component trước khi thêm memo.",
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
      t(
        "Suppose an existing vessel keeps its current name. The rename form might need to disable Save, while registration has no old name to compare. Keep this test with the rename form. The shared input can focus on the label, error and keyboard behavior.",
        "Giả sử người dùng nhập lại đúng tên cũ. Form đổi tên có thể cần khóa nút Lưu, trong khi form đăng ký không có tên cũ để đối chiếu. Hãy đặt kiểm thử này cạnh form đổi tên. Ô nhập dùng chung chỉ cần lo nhãn, lỗi và thao tác bàn phím.",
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
      t(
        "Try changing the date range and reloading the page. If teammates should be able to share that filtered view, the URL may be the best place to keep the range. Choosing the owner of the data often answers the library question.",
        "Thử đổi khoảng ngày rồi tải lại trang. Nếu đồng nghiệp cần gửi cho nhau đúng danh sách đã lọc, hãy đưa khoảng ngày lên URL. Khi biết dữ liệu cần tồn tại bao lâu và ai cần đọc nó, việc chọn thư viện sẽ đơn giản hơn.",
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
      t(
        "Test the more difficult case too. Let the server save, then drop the response. A useful message here is “We couldn’t confirm your changes.” Fetch the saved record and compare it with the draft before offering another save.",
        "Thử thêm ca khó hơn. Để máy chủ lưu xong rồi ngắt kết nối trước khi phản hồi về trình duyệt. Lúc này, câu “Chưa thể xác nhận thay đổi” chính xác hơn “Lưu thất bại”. Hãy đọc lại bản đã lưu và so sánh với bản nháp trước khi cho phép gửi lại.",
      ),
    ],
    [
      "PWA",
      t("Two parents, two devices", "Khi ba mẹ dùng hai thiết bị"),
      projects[1].body,
      projects[1].chapters[1][1],
      t(
        "A useful two-phone test is to go offline on one, change two different tasks and reconnect. Check both phones, then repeat with the same task on both. These tests expose the difference between merging separate records and resolving a conflict.",
        "Một cách thử với hai máy là ngắt mạng một máy, đánh dấu hai công việc khác nhau rồi kết nối lại. Đối chiếu cả hai màn hình, sau đó làm lại với cùng một công việc. Hai lần thử giúp phân biệt việc gộp các mục riêng với việc giải quyết xung đột trên cùng một mục.",
      ),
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
      t(
        "Write one acceptance check together. Open an existing record, change the name, then cancel. Reopen the record and confirm that the old name is intact. A test like this often prompts a useful conversation about whether to warn before discarding edits.",
        "Thử viết một tình huống nghiệm thu cùng nhau. Mở hồ sơ đã có, sửa tên rồi bấm Hủy. Mở lại và xác nhận tên cũ vẫn còn. Ngay lúc này nhóm có thể phát hiện một câu hỏi chưa được bàn tới. Khi người dùng bấm Hủy, có cần cảnh báo họ sẽ mất phần vừa sửa không?",
      ),
    ],
  ];
  return { jobs, projects, posts, skills };
}
