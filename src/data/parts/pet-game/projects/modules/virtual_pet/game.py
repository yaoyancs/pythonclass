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
