from .pet import Pet


class Dog(Pet):
    species = "狗狗"

    def speak(self):
        print(f"{self.name}：汪汪！")

    def play(self):
        self.play_activity(20, 25, "兴奋地追着飞盘！")
