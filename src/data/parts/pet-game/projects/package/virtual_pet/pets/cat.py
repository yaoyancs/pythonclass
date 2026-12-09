from .pet import Pet


class Cat(Pet):
    species = "猫咪"

    def speak(self):
        print(f"{self.name}：喵喵！")

    def play(self):
        self.play_activity(15, 20, "开心地追着毛线球！")
