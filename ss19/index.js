function initData() {
  contacts = [
    {
      name: "Nguyễn Văn An",
      phone: "0901234567",
      email: "nguyenvanan@email.com",
    },
    {
      name: "Trần Thị Bình",
      phone: "0912345678",
      email: "tranthibinh@email.com",
    },
    {
      name: "Lê Văn Cường",
      phone: "0923456789",
      email: "levancuong@email.com",
    },
    {
      name: "Phạm Thị Dung",
      phone: "0934567890",
      email: "phamthidung@email.com",
    },
    {
      name: "Hoàng Văn Em",
      phone: "0945678901",
      email: "hoangvanem@email.com",
    },
  ];

  renderData();
}
let form = document.getElementById("contact-form");
let nameInput = document.getElementById("contact-name");
let phoneInput = document.getElementById("contact-phone");
let emailInput = document.getElementById("contact-email");
let tbody = document.getElementById("contact-tbody");
let submitBtn = document.querySelector(".btn-add");

let contacts = [];

let editIndex = null;
function renderData() {
  tbody.innerHTML = "";

  contacts.forEach((contact, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${contact.name}</td>
      <td>${contact.phone}</td>
      <td>${contact.email}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="handleEdit(${index})">Sửa</button>
          <button class="btn-delete" onclick="handleDelete(${index})">Xóa</button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });

  if (contacts.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">Không có dữ liệu</td>
      </tr>
    `;
  }
}

function validate(name, phone, email) {

  if (!name) {
    alert("Tên không được để trống!");
    return false;
  }
  if (name.length < 3) {
    alert("Tên phải có ít nhất 3 ký tự!");
    return false;
  }

  if (!phone) {
    alert("Số điện thoại không được để trống!");
    return false;
  }
  if (!email) {
    alert("Email không được để trống!");
    return false;
  }

  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  if (!validate(name, phone, email)) 
    return;

  if (editIndex !== null) {
    contacts[editIndex] = { name, phone, email };

    alert("Cập nhật thành công!");

    editIndex = null;
    submitBtn.textContent = "Thêm";
  }
  else {
    contacts.push({ name, phone, email });

    alert("Thêm thành công!");
  }

  form.reset();

  renderData();
});

function handleEdit(index) {
  const contact = contacts[index];

  nameInput.value = contact.name;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;

  submitBtn.textContent = "Cập nhật";

  editIndex = index;
}

function handleDelete(index) {
  const confirmDelete = confirm("Bạn có chắc chắn muốn xóa không?");

  if (!confirmDelete) return;

  contacts.splice(index, 1);

  alert("Xóa thành công!");

  renderData();
}

initData();