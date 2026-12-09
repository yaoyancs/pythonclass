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


if __name__ == "__main__":
    print("正在单独运行 pet.py")
    Cat("橘子").speak()
