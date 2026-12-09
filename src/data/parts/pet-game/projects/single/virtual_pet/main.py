class Pet:
    count = 0
    species = "宠物"

    def __init__(self, name):
        self.name = name
        self.energy = 50
        self.mood = 60
        Pet.count += 1

    def feed(self):
        self.energy = min(100, self.energy + 20)
        print(f"{self.name}吃饱了！")

    def rest(self):
        self.energy = min(100, self.energy + 30)
        print(f"{self.name}休息了一会儿。")

    def play_activity(self, cost, joy, message):
        if self.energy < cost:
            print("能量不足，需要休息。")
            return

        self.energy -= cost
        self.mood = min(100, self.mood + joy)
        print(f"{self.name}{message}")

    def play(self):
        self.play_activity(10, 10, "开心地玩耍！")

    def speak(self):
        print(f"{self.name}向你打招呼！")

    def show(self):
        print(f"{self.name} | {self.species}")
        print(f"能量：{self.energy}/100")
        print(f"心情：{self.mood}/100")


class Cat(Pet):
    species = "猫咪"

    def speak(self):
        print(f"{self.name}：喵喵！")

    def play(self):
        self.play_activity(15, 20, "开心地追着毛线球！")


class Dog(Pet):
    species = "狗狗"

    def speak(self):
        print(f"{self.name}：汪汪！")

    def play(self):
        self.play_activity(20, 25, "兴奋地追着飞盘！")


class PetGame:
    def __init__(self):
        self.pets = []
        self.current = None

    def adopt(self, pet):
        self.pets.append(pet)
        self.current = pet

    def show_all(self):
        for i, pet in enumerate(self.pets, 1):
            print(f"{i}. ", end="")
            pet.show()

    def switch(self, index):
        if 1 <= index <= len(self.pets):
            self.current = self.pets[index - 1]
            return True

        return False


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
