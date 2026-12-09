from pets import Pet, Cat, Dog
from game import PetGame


def valid_name(name):
    return 1 <= len(name.strip()) <= 10


def adopt_pet(game):
    kind = input("领养猫咪还是狗狗？1 猫咪，2 狗狗：").strip()
    if kind not in ("1", "2"):
        print("只能领养猫咪或狗狗。")
        return
    name = input("给它起个名字：").strip()
    if not valid_name(name):
        print("名字需要 1 到 10 个字符。")
        return
    pet = Cat(name) if kind == "1" else Dog(name)
    game.adopt(pet)
    print(f"领养了{pet.species}{pet.name}。")


def switch_pet(game):
    if not game.pets:
        print("还没有宠物。")
        return
    game.show_all()
    text = input("切换到第几只：").strip()
    if not text.isdigit() or not game.switch(int(text)):
        print("编号不对。")
        return
    print(f"现在照顾{game.current.name}。")


def main():
    game = PetGame()
    while True:
        current = game.current
        print("======== Virtual Pet 虚拟宠物 ========")
        if current is None:
            print("还没有宠物。先领养一只。")
        else:
            print(f"当前：{current.name} · {current.species}")
            print(f"能量：{current.energy}/100  心情：{current.mood}/100")
        print(f"已领养 {Pet.count} 只")
        print("1 喂食  2 玩耍  3 休息  4 打招呼")
        print("5 查看当前  6 领养  7 查看全部  8 切换  0 退出")
        choice = input("请选择：").strip()
        if choice == "0":
            print("再见。")
            break
        if choice == "6":
            adopt_pet(game)
            continue
        if choice == "7":
            if game.pets:
                game.show_all()
            else:
                print("还没有宠物。")
            continue
        if choice == "8":
            switch_pet(game)
            continue
        if current is None:
            print("还没有宠物。先领养一只。")
            continue
        if choice == "1":
            current.feed()
        elif choice == "2":
            current.play()
        elif choice == "3":
            current.rest()
        elif choice == "4":
            current.speak()
        elif choice == "5":
            current.show()
        else:
            print("没有这个选项。")


if __name__ == "__main__":
    main()
