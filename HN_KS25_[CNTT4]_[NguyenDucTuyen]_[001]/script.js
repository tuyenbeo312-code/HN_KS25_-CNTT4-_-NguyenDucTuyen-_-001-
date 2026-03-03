let menu = [
  { id: 1, name: "Salad", price: 30000, type: "Món khai vị" },
  { id: 2, name: "Phở Bò", price: 55000, type: "Món Chính" },
  { id: 3, name: "Cơm Rang", price: 40000, type: "Món Chính" },
  { id: 4, name: "Trái Cây", price: 20000, type: "Món Tráng Miệng" },
];

const displayMenu = (menu) => {
  console.log(menu);
};

const addDish = (menu) => {
  let id = +prompt("Nhập ID của món ăn:");

  let name = prompt("Nhập tên món ăn");

  let price = +prompt("Giá món ăn:");
  let type = prompt("Nhập loại món ăn: ");
  menu.push({
    id,
    name,
    price,
    type,
  });
  alert("Thêm món ăn thành công");
};

const deleteDish = () => {
  let keyword = prompt("Nhập tên món ăn muốn xóa").toLowerCase();

  let result = menu.filter((t) => t.name.toLowerCase().includes(keyword));
  if (!result) {
    alert("Không tìm thấy món ăn");
  } 
   let comfirmDelete = prompt("Xác nhận xóa (có/không)?");

};

const updateDish = () => {
  let name = prompt("Nhập tên món ăn :");

  let t = menu.find((t) => t.name === name);

  if (!t) {
    alert("Không tìm thấy!");
    return;
  }

  t.name = prompt("Tên món ăn:", t.name);
  t.price = +prompt("Giá món ăn:", t.price);
  t.type = prompt("Loại món ăn:", t.type);
  alert("Đã cập nhật món ăn!");
};

const searchDish = () => {};
const sortDishByPrice = () => {
  do {
    let sortChoice = prompt(`===Type Sort===
            1. Increase
            2. Decrease  
            `);

    switch (sortChoice) {
      case 1:
        menu.sort((a, b) => a.price - b.price);
        break;

      case 2:
        menu.sort((a, b) => b.price - a.price);
        break;
    }
  } while (sortChoice != 2);
};
let choice;
while (choice != 11) {
  let choice = +prompt(`===== Menu Nhà Hàng =====
        1. Menu của nhà hàng
        2. Thêm món ăn
        3. Xóa món ăn
        4. Hiển thị danh sách món ăn
        5. Sửa món ăn
        6. Tìm món ăn
        7. Lọc món ăn theo loại 
        8. Tính tổng tiền cho menu
        9. Sắp xếp món ăn theo giá
        10. Tính tổng tiền
        11. Thoát`);

  switch (choice) {
    case 1:
      displayMenu(menu);
      break;
    case 2:
      addDish(menu);
      break;
    case 3:
      deleteDish();
      break;
    case 4:
      break;
    case 5:
      updateDish();
      break;
    case 6:
      break;
    case 7:
      break;
    case 8:
      break;
    case 9:
        sortDishByPrice();
      break;
    case 10:
      break;
    case 11:
      console.log("Tạm biệt");
      break;
    default:
      console.log("Lựa chọn không hợp lệ!");
      break;
  }
}
