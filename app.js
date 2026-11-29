const tracks = [
  {
    name: "Jesus v2",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAAAQBgCdASoyADIAPqlSok0mJKMiKBQIAMAVCWUAz9oQfleq3MAAHZwwGtM9eiRzWd2TjymdRddfO1gA/vSbXIlHHNIFb5cK3qi1T/Lf+W+VfLT+BSdQnmTYz3Qs7CXv+ndcyd/07OsAARfH2YGlYxZy/4VsiYIfK1wDzaZBGibDBPwzrLq9VX6dvmAeJ1jc9kiqJvomYkC43rEy3AA=",
  },
  {
    name: "Москва слезам не верит",
    album: "SC WARS MIX",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a9/d5/75/a9d5750c-205c-05ae-3624-26d5eed75b4d/cover.jpg/600x600bb.jpg",
    single: false,
    fallback:
      "data:image/webp;base64,UklGRtgDAABXRUJQVlA4IMwDAADwEgCdASoyADIAPp04l0kloyIhMfxu2LATiWwAtRshSxyRbI/nNwUNnXb9ZP+i3XnmU/Xj1ctN83oT/K0DTIjMVYK6ZJnUSZnG3PPlxaY1A/u8nv3nDUcThoAkIDf8vOR5/ENuc83ObTSOWG8v84xHl0Vq731LoKF64qtWvEwjJkbBoVwBriLCjN7QZMAtBqqoXc94dLB18d15FR37YzKgAP7qTb5rrLDv5AVb0UZuDrYGuzUUIZKv3mwWCqA//1C3iUq1D8FUXMt5Z8BQWKfN4e86FTyQN7YaNBrf5giSAsK4JL+HW1bTtba8W46C2qF6KtXQeALJ17TJsfdFMaA/Tbb3mTOb6Pfkbq1tloVujpO4AL5hXYebuhiYWLmWj9oOPQMgpjeFKVTZEPSGz2AlfYcB/YJTRTK/0jT45NOzBSehFgI9CkupdwwblMng26ZQ0Vfj3ZlxXTtPOmUOqYFuaV947Vp8S7yIgm9c1VFKiifZuUQs2skvoywblIp7SRQ+Kp2YWNMi8CwCkE377UNJiP3ROM+KSvzr8HAJ3624xbXSovy+W9EPJSQmHNXBY2RUDjnDP3xnIWmA67gr0AUWT6nwaZ7SOIgYJK+l3lYwNhZ4hK+zDnj0wH1t2poFbVjD+LRuCgCUzBVEHlC+GUIu0r6IoD2R/WQK5PDxCVotev4pnxBwabuInjMfqld1dxjzezd+UDDuodALnL9+PWdANXH5P5dY3+Z/jrs11CUpIrMTv9v01w3LJQKKuFKM4J7NM51LexeUntd1URaLZJ/CCewraesBPKdPwBLh8VWsLKHdNwuD0VlI2AIK0ZEgrRBqkoVBZratJCZuPplYNb2/jQFt+csW07vKNuArnRoY4NrD9gHoap2sbuR8NqH1ZEDHn0yzt7/e2cO7izw2FD8MoDgX+O+HhAnVD82kwIOvoYoDAYWgm3U4PuXSxZLsCyeLhStFzBtrxsL0UK/Jc+qZOCg+q9eqVKV1kAQUf9C5WPlNtnxmcBEZP1kboA3hZGE2rdPtXhA00ByGmVyDkEIRQpW2L6eozPPmfwnHOy61D3buslXlqY3i7H5KWUtbLWoASKJW6MCQeNOQKUV+WWALhmZV5N+lgD0UApzLE5lAivuI1BCZN1YedG9mubykGdvRSwfMCxQXxQERNZC5i7O7l2XN7YkHh+YzY5Xrv/lik1I+i703JjhpV+bLhQBA7+gc7wlFysjDlsp7zjIrGmICfUImLBqN/CEqA0KE/PeNM7mO4uyoQGBBYcrEoOWPRuE/X5882gABWIRzAAA=",
  },
  {
    name: "bye, bay<3",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRuwBAABXRUJQVlA4IOABAACQCgCdASoyADIAPqlEnUkmI6KhMBgLAMAVCWYNuEV1GgQ633LATYuxaB6AHTAERFu5vQAK/8BXrY7FzpsR6/2qaQQ4B+jr4VuQrXDcAFn/dc4FBKNsXB2nU8hpjgAA/qzfe1+LyvmtYrnx6adszIatPnANP4ZEc/+Tb0GPnf/8TZs7vYvnf/mRxKqhZdJLg6TpcxTJXs7Sm18vwLX/5OQxzj/+Tj3Q2HKhotsJ4V/nRAlECY56+okXLHdkHe4e95uwyzjEpat6ev/xYbTpw85qKch0XAQXvA1V6YA6X973a6pO9vXBokmtFkcLYYXjuwgH6Wc/R9iHSxxRyzkOJfxP/3MPDxWfVdZ/AouSw8CzrXoRuCIQbvrMu35kgq6FzXggpTUi92IoF9K1wUjJdf4P1SuOoifO0dgB9ut7hsi+gfQ6pSnfzJGCy2K+hWVgWjZiB6aN+L7lYl0z4rpTaWG2BBOzh6r8WzuSeqm6q/MTWklPgUffX5iVc9z1TgLXE41wDnb1yRKV7qYyr8e1l0o7rUmpO3j9cRNXXQB1NLPUlozCjsLGwvfVJSYfHMWJ6bVZE1WrRqV9PBcjGC9xP7cCuk3O5qsAmTkwW+cSHQf7kNaUr7kdKyCyOwoPi7G+AAA=",
  },
  {
    name: "z1",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRvIBAABXRUJQVlA4IOYBAADwCwCdASoyADIAPqlQoU4mJCKiIgogwBUJaQARU9OCtGZAF81tX0yjxxfPfsD7q6lkJvHb9M8rUNNlvmGLoZ/2rHsw4tMQW74Kr983j0mYESafd81gbh2w4ZW8EFY9nVUUaKffPq8AAAD+7m/Tuwik/Powmxd7lkoB18eNyQRuvqQd7eeJd5p6RlqpSEM9N3zLC6cv6520J8LpRW0Ww83bEAokjeMya/II+rxTkZZP+Mh9Ahzy7UztAB/AYNIGcr48pimJ+N0Rylf58iVLd85pBUS2/O4wzvx0MvDL8+kVQizwcDBXy7ZSkD4GpP3r9XaP65Veq4j2CMUmpb1RGUa9ls6VrGOfllrT986u4ApLgQoAUaqYM14pdwb3AdHRAnQcCtsK7GkC00AzsTVsNN11LDh8XELVKOr6CzdL5dHWaa3bvSsiOFrbgdzmKF1snkvrpfdWDC1cIHoJgDyXfRM/9kZ2LyFrpmGjXDIk4DRoZa3rYq+9xEBTejrUexAHUUChzgt9bijvAx7aZgjpHm8pUf9WjG/Swq4olL/53vT7twD7+sjAH469YAJqbTjmYnG0zD64JTnkKcBl7AulT8UnN5tQwV1dw63WIxCRiX1oNtMn5n+acZR6p22U3gNI0LdjMTkAAAA=",
  },
  {
    name: "Hello, World!",
    album: "ZMod pt. 1",
    cover: null,
    single: false,
    fallback:
      "data:image/webp;base64,UklGRu4BAABXRUJQVlA4IOIBAABQDQCdASoyADIAPqlMn0umJCKhog3YwBUJajuDiABBli7/busEoB3H5AOk4N94pdAB5gP2A9Zn+AdQB/a+oA59T2b8iKV6VPLuvVwjMX905bjfzbNMlCHqnqV8Ggi5XIc5wVeeDM4rMJkQnN0RMwm1QfBsAP71JK01ZHT4sYDqoL2907a+XuCMvpWuv9lGYutJ5/FPnnO2WodY5TNTPu8zDEfx7R9MjrXpj0ZnLpPM4q2qF5DN3ndx6D/yMbhinxZBtIIZ1CGcD+WCY0SIkhcGeYSLNEJOZAtfzrX8bj8XETxjDkefQnBPxFkiYti2dlRdOEZIGdspLrQFNXI0StN16hHaeOQmPwH0C5CdSi+OnPp37jEMuJ/LWipoyYwMXzCVVcVvtNdKKLMV7V4MUaSvwWIv0qiNKuLtSxbVdgx/iATp0UdQtvG2XffxGt+UdwgJ9AUj8HSpMm0SZfS6bxdn70pOBEXu5c21WTIzQC3gUf6TdEPZV4xFL9WAnp2JlBO8yb4Za/D3iglRxE2bmrgpsMhcbENmgbh5aYY8zAR2Ky/MWzSqnJhoSveUYl4L1NUfNUYMfkwplrkpw8TmJghKIg4jzMB4wy/k/dFKljWk+RKHQuGZfsAXw4kCyzY5bwgAAA==",
  },
  {
    name: "addon (u need me)",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRvYBAABXRUJQVlA4IOoBAABwDACdASoyADIAPqlMn0wmJCKiIg3YwBUJagC8ocDZ3fL+O+QCnX+MDmJekB5gPOZ6GbqIufV9mmsmoIDWVsXz6J5wpUdValo98FB8VAVONiwTwZwjP5wHmUROc9rI1bHj39W7qmW5BLMi1AAA/ub6tH6DAr/F//PTy2qHXmwZh9U6ow/53JNaBKz+z/9DqQVf85X/fDRR9KP9a4Odf/hKcwlrt71dpdPMBFz3g4KaNxPTV4D/SCuE/biXCi9k6Q8lzRlO2ZM7mUM/rMDWByNocI+k92SdFbg6rKatV5qQE/HgX5XAYo+LBFa4bdLNiq8wMMppraJutBdwqcfeQ3i1xmzybzbkVIIzUXOaPc73w6t7Om/SN+d+W7nie44eEyPZVAHPr4qj0G5k9TDgdz9VknTVXgmfYicdD91xGAD4DF9bJzj+v/RxHAdICtyhPyIOIYo2hs88aI32/zzNBCmF4ka6OfPmNBrslzCd22lv2Q6hjEpjqZfAr4dgFJhwvs9rpVQKEAU0+O9CpImITIxtbmuAPa4YaZ25/0Me/jb9tg9LVRVAn1j9KmLm3/qQYlJYvdlFybiiZU2rkLaBG2ODDpRROgp3i8ZoNjF1Z76cX5G2XKUUKNbtzuT6zR74Tetb4+qGhDF8UAAA",
  },
  {
    name: "creepy groupes",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAAAQBgCdASoyADIAPqlMoEsmJCMhrBqoAMAVCWUAzpyAd0gHPlMYElKaTsrjNgs8anR5Fz+DEpFPXhAA95/Vv3W6lP0LUh/dLCG6db/dhRp8nfnYa7PegWV+SL4cxEcN22K1ZYViA/pDQG4XM0NSJrtgIArlQNB1RqCnVQSCC83jXHTCNKyZvTbx2SrEjK+XJGwrwi+IOHmICi/tbWxWEQRl2Cm1ar9Jigj1CvgJkflmZDnF/4ZAAAAA",
  },
  {
    name: "элитры",
    album: "HBD22",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c9/b5/d7/c9b5d7f6-e567-ddb9-0ce3-ad620c13eaf3/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRk4BAABXRUJQVlA4IEIBAAAwCACdASoyADIAPqlUo00mJKMiJhVYoMAVCWkACqK3iDFav7TyifQ4uQnYYbZyEf2Kl0kAGJCOKNeu2NnzoajkeA6E1NGnSRYmAAD++TeMxqEcISR/1xezR7//7DPs1u7fnPde9elqvW/CzC/Wyurwqcoi8fXGOtvbqqPrrV71lLQ81Sm979X8FCcUIef7HwWB7PbtcSX7dRdPee+mZ9uP+VzeKY4/2McGu3OsaUPXNZvXWSnBtB/HUDn/+lR/3SO9SchU39ex0ZQb58vEs/udfmBY/Nyt1VzHBVs6mo1myjn9ks4kCKovCc4vlPwrWbmwXasAfcxgT0yLnM2ElZ6f2bIc5j9yKHfXoEEkvMjqEhdJXCRGqKv7pVKY0evsGnqyqTNapd5dNPNgoDPOauaK0ocsS2vF5gGkcj3AzgeKAAAA",
  },
  {
    name: "Набор положительных качеств",
    album: "SC WARS MIX",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a9/d5/75/a9d5750c-205c-05ae-3624-26d5eed75b4d/cover.jpg/600x600bb.jpg",
    single: false,
    fallback:
      "data:image/webp;base64,UklGRnIDAABXRUJQVlA4IGYDAACQEACdASoyADIAPqE8mkkmIyKhMfxraMAUCWwAtGevxFGKueZILqltv1a7bzzAfrx6xWmwb0dPr+ZESJr1SgLWg2JWU3PmWVFXF7o8eS40xYCsJLD9giRAIu2hAF4Q503iBbEP98YDtmoyDS2UcT2pz+L4xjZ5F2Kp15o7kVdg5hri/9lyCkOnWAU1zAAA/upNvm84uZ62bv+GGwzcV9Zobh/Da2r59aiPe1xgh+DoQ/Aphr1NTT2+bop/XVLSaWPD3mudDm0u/8jNN6GeVwixyjKMNAXCsj/pT+mQJC4ynD2tZ5jE6PISGNw5E/mGH3PWepP7TYrbg9LwTlYiafnojBTqopA9ndzQAQkmUs/x4GKKH+OIiWFRXZmNK0l/yFnCXK2awjafk5wY9U5kzGk5BmWNruMIpzJZBHK2Z4jaxwuouDc/u7v31W3VEj6DAKzDV3iOB7oun2fvfIqkL4IIgiXoXw4m6Ow/w8uAeJxa4PKBJABGnLEn0+lz1YCXosvg828o+2aYTKZYa9MfojzNajPDN4K/L9/RFrZ++Snqt9KznfHhrpCc27ebua2Xtmn9uX7265AxMDAQ92FdTyaCsdursap9nclv6eUG9eoewP4hP9IRiI1zkg/JJX4Ory1QBL3H6nIu2NJNrUmmA0cqd8TNGSgxHd+U1vyNlJp9+PUftjK98n65Fzn3P8gJafcGH2LMSkQMNuK+rfzj94Lqh0TM1Wcicjz3/ZmvrsJGFn1m0iHtEzwqQBUZ1WZjGVx0A9NrDYcOx6cpa+6SShXosL4A2bBMoGNOid+RZ4sQ5gTVZB1CBU/ZuiRB9ACNsGxz+BS4zm8NhKrnowVzSKwVCRihIXfEnYS8VB0xkeD/78N47Emb17PwdS+M0vw/V5f9nnKKm57sdEqcVvDt2nCluTj62HOGcMiMAbiAECiwGSH84sdZgNkw+msfzxVxjTIXb8q2fGZU4iOpheL3es+do/mAnJgCrCY6opZVENu8s7nWG9oSQkoBYyZy7AsdR7rwV2LOGJVqeFgfzhGEHyqdLGI1+ybqXhSZ9Bms97MpviTSxe+mJQ1Ast/fwoyrCp6EWrDVRtJ4HNP6VcEImUnpa9PWBsn/BU2yJvv6CrVfMaXY0hVT62RGV1ekwsGME7dCdrkAAAA=",
  },
  {
    name: "20kg",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRgACAABXRUJQVlA4IPQBAAAQDACdASoyADIAPqlInEumJCKhrBK8yMAVCWMAvNfpOqDT6tLm55lL3ypRzFsziRRAfIpo4QTpxpQkmqCQb861MmAYwplonj8UN713sOoEpC7Pkqr35/VqqJTswL2ENn1pZZ5mlMS1EqAA/v3b1dvtm+EeZ3fQYKLTzyJoRXZMPZYTOvCdwM39d1ebSLWnaRUuYKJR/WccrWnM9Hvs2lxkT1qYlzMcNmFXTsPHyS9hWzvf88ZtT4r3Oq0vXA2cGGMsGFMDgJawDUuDsD/evWmi+2SoUjVPMDvg21DU2GSTth9+xLdN8uJvjOuqiy8owv5qYl/c7Varv9wOZYbN0fUotAeu63MQY0s3GuovxqRvxJayH/QvuNZ74vZfKeohrFiue1AseNp0VK9ZCdwfROBe1zpn8WgfMc8m/OvYDN88pXS4JeG75BEcnOb1t/Kp0ZR7b2aZIl7iCjqeKCtEqdcgh+mXxLxnQAbrRCfoIOZrlWl48QDgEIThErDVkWmAU/FDAXJNB6BFXfPNEV8auFlKtIROf6pjo7phXyg0W1iAHrbsyQ+R7X0nnh44E7bu3ur7dfRUn/g/2zkt+TzwIT4xe9YfRKyyU3K06rqVWnbRfUZy/GAJhjC3vj0fMiKj3AFn6AcY0i3+AkS8SlhI9ZYk+YwAAA==",
  },
  {
    name: "1bp2",
    album: "1bp2",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/03/e3/d6/03e3d6b5-4d2c-4459-d4ed-44ebf251aa32/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRqwBAABXRUJQVlA4IKABAACQCgCdASoyADIAPqlOokymJCMiKBQJWMAVCWIA0xxpDeLYdjl+oHBq5LsA7YTDL69ONncWfnf5n3Gkb+nDSv1G5E/LuLy1ITDz0jP4rmRHmseBsg5L9g2l7lvFqOAA/QNlV1xnUrcSPNDHHB+ihXeO3gg0qAM+lLFqeYfttktQUM+T5pdbIPzdLVf+aIrQjer+5OSxh7DToq5Fs/OUY4acOQz/EyEIaFOadD+sTIzZ8UcLL9t/sgq7TF68Rg0N5l8srXIVHnSYYTq8mhwxl044A0Z4znRbqs1TIVnEovSJWYjOYi3br0A57hLypcKdplApE6XPeN9LkVWWQ+1rJgZdNxkM3TrLI+P22Qh3LsBAOVoqjGwyuQXYvu7enTSjDdD9Wa+7uFZPe56z3PXn07b4gmMhDkU5z+oCOjBZzmRRBHWYXUqUvStvnX5CreVuHB7KXB3CeJt/fGbkLkR4qC5p9sXhrkdVAnvdpAgXDvQfqoFmR9pA1nBesBJHZpSik274hrXR97Wf1f7xDXNY2pUwQoMRZo7YM2y5S8AQ7AAAAA==",
  },
  {
    name: "mansion",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "VoidHeretik",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "z2",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRhwDAABXRUJQVlA4IBADAADQDgCdASoyADIAPqlEm0smIyIhrBgLMMAVCWgArz++COyO7h2D5IwpZGP6/ZQw3oc2r35UK3/ZKe/3S+BjfnMWl5TYDgR56EDTZiE3OR9XEnQGOWcXtfJZz6U2eSGcVpUsFGDogtFWY6TXOX0almz6sMNBu+kXWF656vGOaUaAAP64XnfpnTKny940bbgDKhD+s+GwY3eg6HJcaMYAxmG6dvIIYM24WSy0h+IcvrXMCb7MAN4Z7rz+D1cN9OxDzROQto8MDdejwvwM+mM/vL340VqY6OTC4ezXO2X6Tuesi5YeaHuVqwMDL3yYBYP1ANXyWAuJTLuY6soLR2Y3Ecn0EavJBGcrMkPMnby28N3n6v2rhSM5kNqliat4QXN7g2Ogk9Am37inke1p4NrRRJlXXT7NzLsh+7zq43zoZ1DMrXjVr+m3Q5cnHTapvfWJSNrhKMUnfe4ZvFELfnK8xpyXDeFa7HlWSfD6zCUmijfB61HcZcv4W8lcqOrXVC5oh3uHx6ExaKHwyiz/MicHc7v6mm9ZD/7RkQB7VzKaF4UdJ9EhPnGoBtyrDmRPEKm0VCuIIejI/noBk0DUZ6R6N7dLctN58vHkhQEPyXrq/Kx2Tv2Ax7gGU3KG93+ob6il9/t5wKTi6FIbzXDm3FJ92ZW2IPczxPF0fZPNARUgI6LCxGCetx/Y+nY0DPXKRTWmEsek/72ogxIqcRmHt1CjaYQFINDEd8vBUcoGIVfPLq1k+lXlVOPGuImMEoqLPW40bFEYatEXF+zfU0MUlFPZKmpMDhz5t4AeaLOCVSQZayh4viZEfZ22m76fqr0Sjjq9nNVMyhoP7cYHuVYpt2k6T33KP9EsTW9h+b8P0dZNTNaI5fuNJZJZi6HWKg9X+Py/7aGA0XP9IH5cQT4wobfQfA3f/GVfn9vc5qCu4aTqT4a0tcSl6hawKzAQXLf45ZnA9SfLk3/1nL9ptZJD7cA8AAy55Hv/MdV9GDWh6yXrKRNW+H2ET86/16ch3YRVKQRfP9NI9vyaFPx73miY6yXSIAAA",
  },
  {
    name: "poketlock",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRk4BAABXRUJQVlA4IEIBAAAwCACdASoyADIAPqlUo00mJKMiJhVYoMAVCWkACqK3iDFav7TyifQ4uQnYYbZyEf2Kl0kAGJCOKNeu2NnzoajkeA6E1NGnSRYmAAD++TeMxqEcISR/1xezR7//7DPs1u7fnPde9elqvW/CzC/Wyurwqcoi8fXGOtvbqqPrrV71lLQ81Sm979X8FCcUIef7HwWB7PbtcSX7dRdPee+mZ9uP+VzeKY4/2McGu3OsaUPXNZvXWSnBtB/HUDn/+lR/3SO9SchU39ex0ZQb58vEs/udfmBY/Nyt1VzHBVs6mo1myjn9ks4kCKovCc4vlPwrWbmwXasAfcxgT0yLnM2ElZ6f2bIc5j9yKHfXoEEkvMjqEhdJXCRGqKv7pVKY0evsGnqyqTNapd5dNPNgoDPOauaK0ocsS2vF5gGkcj3AzgeKAAAA",
  },
  {
    name: "z3",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAAAwBgCdASoyADIAPqlSpE4mJKOiIgkQwBUJaWuVABjvVxSw5bM7GbJtnFXBkUgc2Trk/Ujt5RmmJSXYAP740OzUyTVeO40mGEO99o2BT/LpDutF+qYrwci0Q3zwRtzLoEHGuFbwy8mnUFPMYbCu/XBo1lntIiHu0H+Lv9M0cW3jC8CgNoqGqhcHfc5EZE/GPUZMAb1PRsBzG3BeidkH7abbGc/JZUKPbdzvy04C3N4D7JCjugNqmXg1FKQAAAAA",
  },
  {
    name: "История маленького Водопада",
    album: "История маленького Водопада",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/80/a7/e7/80a7e7b1-f209-e84b-54a4-714f2fb52e7f/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRiABAABXRUJQVlA4IBQBAACQCQCdASoyADIAPqlEnUmmI6KhLhSccMAVCWkA1BRRUJwRBEQP8fZok0tN2FE6mrpWOC903v/ImAEPpba9WlryXA75DVrmyhsYwafjD9rQIinQnCuAAP7or6e7FCSqyhDu0yHrAB9Fxm7DOiFjorGXPeePdaX7HsGV6oVwsbPZtmFwbTvdVE4wqqpa3LhAnZIO44n/LwD7KncmEnqHOZ6ShoLaYQuEuBuwh0kcCLc7QILMU1dUMdMVZKNC7z7icqpk4EsAQNzscYUCZfLhRJ1tXVkLR2qygNvHfCt6t4UShkyIjaUNE5vIpVK8sien0HNqj2Xm8gutUMpC7Mk4E4r6aInUlfWJc748oAz3B6wI/n3HjgA=",
  },
  {
    name: "бесконечное лето",
    album: "бесконечное лето",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bb/3d/2b/bb3d2bcb-0bc6-6e1d-dcfb-3b4442365574/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRn4BAABXRUJQVlA4IHIBAACQCgCdASoyADIAPqFCm0kmJCKhMfcckMAUCWcAzNAy+j5GTVky0VS9MVgnKJpqUc4BFqXHiZI5NVvU592d/8GtWYQRMkltnT+Nc1G/BIUXod6FwzIo5ObR2O/w8mAA/u+pWFl8XLYltgkdItxfsLrgcBwE72B1gjz7/l4rZVMs2mFK0WkiuqFcIWBwByBjajU99FzEqe7UHTZXdObm374OP4mkcb6osb5PSTiXcvD6xYGvjzqkI3QRbGeXr3Fums53ipPR4rlg2riweN/ftPZEC+KkgUEhnRl+7wQl9MRdJthqdjYxPRWLfBEnNfDGHTPDG4WcDNc7Wo0rGhwwS1XvfO6CSoPp9o8gHFTItOMMADfR3zg7Mvhr5Cx1ILV91GCBPbgiVbL1od+nXL0nDNt7ogWkStMzStW8p6rca82qVB7PHY9TsrLREDkwa8AdDrljvYr5KGVzDZw9oYRdS1vdc0cRDe7OFh3JjeFuz+gAAAAA",
  },
  {
    name: "sorry;-(",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "shawtyX+",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "SCP-173",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRuQCAABXRUJQVlA4INgCAABQDQCdASoyADIAPqlEnEqmI6KhrBK/MMAVCWcAyAXIZvL8By427uUrwN0zeOH0ZtCdkB1sBFyiOJFJhOCoQ72Do66e3rMw8/eOO++i3aI8VYUhnPrHOr6RRaMGYV49tkKvQJ+ZcWu9PCsgfqaiHNnB55xAAP7duLnubxYNeS4IVISTpH83NHryPp/MrO6VgzHbtznVP3g4ojxA7gvDXt7z9qQvNt+X0c4+MSpYGYqk8PsyXyu2202sVnDwzaHtTwPQ8+MZ0gXc8/zmkSdILX4YjWX/q1Dvhr3mMlWgI7L5GCxOG+7g73s0izsoB+bVkpC7oaVYn4lOU6VlSt9x/J7TAVkZjIWNBZrWRZH/ddAxrGoAtfwaIUpZmnx5bEHbTDZ1bL1KsxITONeM/3q/Bg2lypcZ5V28l/hCybjPcpssU7ZLDf9aLIl9j2xMc1mriko8QKS2fTpRwV3XgVPaHQQB+dL0ztEmb2C+14i/LH1Ps9dNdAHBa7S1r5GRIp7XsVYHy/EogUuRbC4vJXLek/O8whddb0Mj0IJtbBvoyjPDpB6YsQ27trtc7FoLGnX8zJiOHqTKFdalWUiXk+oF/92Mvn/dLcfEKTJhf4aMDsOw7qUsrdT3FBDrPrRC/fg+OApKfDHcvFfYsychfx7h+f4gTENtjenw9zqMIMaA91ojlXnbxDh4hWxHiZSL/lwm9fHDZAZPxNYw78655IoeK3sBVC0GAzq9nmu/OMt5nQ/ZY6xwEbmnTS9o8+kQl9GwWTyplkeYwysiaRj6mC7X0zFDTPzpQlN6d5X2ZH+lOG5S0GwUym9+6jWrDPhqt3XFrc6X15UlhZ+DM9uL0c3E5X+zeOZzf5Ik1B96ZoGmM2XeJZLDNxyabgQbDENzVe/Y2HZuLldjRtxH/bbWg3FF1mWYqipj5kzsNLWeZ4XT/BvN78Bzy5GjfnzfVGsRrzupEjRLp6VcNk4AAA==",
  },
  {
    name: "Мой телефон",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRtQBAABXRUJQVlA4IMgBAADwCwCdASoyADIAPqlIn0umI6KhqhM7oMAVCWcAy2wK9yxOUBx0BmPQDpSgABMOxl2KFHTe4ZGlbeVF1tSrQ9DeHhZeKx7pePP23MOUv7xw3buwJb93D6smhkWlLAy6TR818yE8Z8cHgAD+/WPLuWqXZOWhguY5CV6CjRaJI17ywmJLCx73abWUIhTdFWHFg6jt8NNcjqDxyAed6vTuWpYBanxQ1LfN5K4TY8pOcr+X/HyKUAMFzMlIqqfqKoAYa0B8I3v6usExLIcmikMO1MjnrB9rJFb85eu8CfXpRrtlvaWJ9pxK0fUB9mhBKQtlelkJQeLpRZMPPEguX6mRWcKRJFBNQNcnT82zPN/rFMBVc7SebFLt02NX+D7o+egHAYeXO0A9NJnbMW354vIruZtw2XrEXb3oIvPNI5XEhMYIH3L6PvXFSWynQvjdOMuP4KjB85PB2XvtsYDAJcNFf8pO/2Hl+eF9t/Hyzcbl0iJza2acvNPeQ8VPyST17kSZJ1JYWlD3M2azP54vq57CmfeUL4ujZKNCmAR8M/1yZHDk2od2Smr+s2OJiAZIOgeVejToQPmo56ZxKTBsJBXrh/xjRLt1SSLxAAA=",
  },
  {
    name: "z4",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAAAwBgCdASoyADIAPqlSpE4mJKOiIgkQwBUJaWuVABjvVxSw5bM7GbJtnFXBkUgc2Trk/Ujt5RmmJSXYAP740OzUyTVeO40mGEO99o2BT/LpDutF+qYrwci0Q3zwRtzLoEHGuFbwy8mnUFPMYbCu/XBo1lntIiHu0H+Lv9M0cW3jC8CgNoqGqhcHfc5EZE/GPUZMAb1PRsBzG3BeidkH7abbGc/JZUKPbdzvy04C3N4D7JCjugNqmXg1FKQAAAAA",
  },
  {
    name: "Iceland.",
    album: "dude primal",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9d/4b/fb/9d4bfbfc-c80e-cf0b-f4d2-78a27ea9d97c/cover.jpg/600x600bb.jpg",
    single: false,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "alpa01",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "Zombie Survival",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRgACAABXRUJQVlA4IPQBAADwCwCdASoyADIAPqlKnksmJCKhog7owBUJagDGAcDaHfF+S+QDrgvm4j8SnMS9IDzAecz0M3UPc+t7NZXge5ZpIqYF72TMrdO26Jz06pIhImdSvgzs+ql752aGkkEQA4nUP02KAA0fcAD+5vq0foMCv5yX8/opzstHp/VOd+qdNT/8/pZkFdsovZ+0ieDf/zlf99NuTuTv1rg7iZ3dAalZqkbaFTiQX16Dlu5Qv6PTcdJWFn7D/D1guHqY4gu2U8d17ZpV7pGuMHxG4IXAPHj91UIJEl+VOuAsuKOe0d6d7yDWpXLhl1nV2SYUA+N86iR54ICB2Noho96UWVAdqOozZZ3XqHYM8FfCV7ELqRkxcQ7ATjf5EBHm1dUYBjfxY8lZBs9jqqWk63VTyM0Itj9fta1IFb3ZUvNE22uwDip2AmAjp4XiCN/JV8NySvnjmsY/Q2p/m4NB6sQx06gsJ/QZlHrNkg5k7pZ50C/33uGE7ttNtYGxURgdcLOCjmSx551iHBwrziBhLhNdBVtBPBINYi0gE9HPGfSMXxu9GOiASsW0z9xe4BzI65nz9uhbwafe7NFhO8KUdtJYuF8SJrOJgs00+9ebKdqcTQ6VueHLJ76wXYGdZB/JzzegiEkiUUiEGZ1Fa8eufySUf435bzz9sfbwAA==",
  },
  {
    name: "тушь",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "Welcome to Королевство",
    album: "ZMod pt. 1",
    cover: null,
    single: false,
    fallback:
      "data:image/webp;base64,UklGRu4BAABXRUJQVlA4IOIBAAAwDQCdASoyADIAPqlMn0umJCKhog3YwBUJbAC0MeH+3dXdSTu3yAdOocDxS+oDbAeYD9ePWZ/oHUAf2vqAOfU9m0iNSPnLWY9nU8Z3Uldu16D4qAuyxcENP3ocY+cPkyhycU90JCv/khdYYVOKcBDcHoAA/t4CfeAlXIlJQ82sLuXiK7jr0rXZ+ydWkhB98LhK/O12VHgzYzY+zRh6gLO1L33VGVv3tALVj2wSeN6KTN0Atx9N/8jG4YpC8yHS3r6VQb0V8Cslj7fXX5IBUk4izdxyK6x9G6NeuP/K6vmUYVHsxSlvtkwp1NiWpV9Hbwkr9KCorJd+UuedaWKFLkh5Atqq6+oEHOG9P5PtwQx0Ikheh9l8/X/TY52MbBjNwHJEaJxQYOz+JZAgNVo5bjuNObVWG4qOZAeq3xJzNwsgN5cbN9UIrvh/X2JZJyYe5lZOQ1i1E+CPZolaNsqm9Z8z2fvR28FrboacnGiWz8rIFeQ+2iHwi0UK0awACCS6HoxvMPebsZa/D3mCaiWS7Nx+0eGIgUDPNPgj9PQxrYC47UCyIH6mzyoU6/7id8FTmZe7wMreYH71OY+F9rW+Mj5VaSmRBjbR3j0XYBCOqjP8R5ET1EVOSiPckA08IOieEAAAAA==",
  },
  {
    name: "Christy_Crystal_Creek",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "HBD22",
    album: "HBD22",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c9/b5/d7/c9b5d7f6-e567-ddb9-0ce3-ad620c13eaf3/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRk4BAABXRUJQVlA4IEIBAAAwCACdASoyADIAPqlUo00mJKMiJhVYoMAVCWkACqK3iDFav7TyifQ4uQnYYbZyEf2Kl0kAGJCOKNeu2NnzoajkeA6E1NGnSRYmAAD++TeMxqEcISR/1xezR7//7DPs1u7fnPde9elqvW/CzC/Wyurwqcoi8fXGOtvbqqPrrV71lLQ81Sm979X8FCcUIef7HwWB7PbtcSX7dRdPee+mZ9uP+VzeKY4/2McGu3OsaUPXNZvXWSnBtB/HUDn/+lR/3SO9SchU39ex0ZQb58vEs/udfmBY/Nyt1VzHBVs6mo1myjn9ks4kCKovCc4vlPwrWbmwXasAfcxgT0yLnM2ElZ6f2bIc5j9yKHfXoEEkvMjqEhdJXCRGqKv7pVKY0evsGnqyqTNapd5dNPNgoDPOauaK0ocsS2vF5gGkcj3AzgeKAAAA",
  },
];
const labels = {
  album: "Альбом",
  albumArt: "Обложка альбома",
  albumName: "Название альбома",
  cover: "Обложка",
  track: "Трек",
  trackCombined: "Трек",
  user: "Пользователь",
  avatar: "Аватар",
  nickname: "Ник",
  association: "Ассоциация",
  reactions: "Реакции",
};
const defaults = {
  order: ["album", "cover", "track", "user", "association", "reactions"],
  widths: {
    album: 190,
    albumArt: 70,
    albumName: 150,
    cover: 78,
    track: 190,
    trackCombined: 235,
    user: 180,
    avatar: 70,
    nickname: 140,
    association: 230,
    reactions: 180,
  },
  mergeTrack: false,
  mergeUser: true,
  mergeAlbum: true,
  rowHeight: 74,
  tableWidth: 0,
  tableHeight: 0,
  cellStyles: {},
  font: "system-ui, sans-serif",
  fontSize: 15,
  foreground: "#f5f5f6",
  background: "#191b22",
  pageBackground: "#101116",
  alpha: 100,
  texture: false,
  toolbarFloating: false,
  toolbarLeft: 16,
  toolbarTop: 16,
  toolbarWidth: null,
  toolbarDockWidth: null,
};
let saved = localStorage.getItem("paletteConfig"),
  cfg;
try {
  cfg = saved
    ? { ...structuredClone(defaults), ...JSON.parse(saved) }
    : structuredClone(defaults);
} catch {
  cfg = structuredClone(defaults);
}
cfg.cellStyles ||= {};
let selection = new Set(), anchorCell = null, rangeMode = false, selecting = null;
let reviews = {},
  me = null,
  expanded = null,
  current = null,
  draft = null,
  filters = { album: "", track: "", user: "", association: "" };
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const icons = {
  reset: '<path d="M3 12a9 9 0 1 0 2.5-6.2"/><path d="M3 3v4h4"/>',
  save: '<path d="M4 3h14l3 3v15H3V3z"/><path d="M7 3v6h9V3M7 21v-8h10v8"/>',
  config:
    '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="8" cy="7" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="17" r="2"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4"/>',
};
Object.entries(icons).forEach(
  ([id, v]) =>
    ($("#" + id).innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      v +
      "</svg>"),
);
function toast(t) {
  let x = $("#toast");
  x.textContent = t;
  x.style.display = "block";
  clearTimeout(window.tt);
  window.tt = setTimeout(() => (x.style.display = "none"), 4500);
}
// Both fixed routes reach the same database; writes are never retried automatically.
const API_ORIGIN =
  "https://palitra-tracks-preview.webbridge-test-5bdc94c7.workers.dev";
const RELAY = "https://functions.yandexcloud.net/d4esu9nt6obejilu62nb";
const TOKEN_KEY = "trackPaletteSession",
  VERIFIER_KEY = "trackPaletteLoginVerifier",
  PROVIDER_KEY = "trackPaletteLoginProvider";
let route = "direct";
const base64url = (bytes) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
function routeUrl(which, path) {
  return which === "yandex"
    ? RELAY + "?route=" + encodeURIComponent(path)
    : API_ORIGIN + path;
}
async function selectRoute() {
 const probe=async which=>{let r=await fetch(routeUrl(which,'/api/health'),{cache:'no-store',signal:AbortSignal.timeout(8000)});let v=await r.json();if(!r.ok||!v.ok||v.service!=='track-palette')throw Error('Маршрут недоступен');return which};
 try{route=await Promise.any(['direct','yandex'].map(probe));return route}catch{throw Error('Не удалось подключиться к базе. Проверьте интернет и обновите страницу.')}
}
async function api(path,body){
 const token=sessionStorage.getItem(TOKEN_KEY);
 async function run(which){let headers=body?{'Content-Type':'application/json'}:{};if(token){if(which==='yandex')headers['X-Track-Palette-Session']=token;else headers.Authorization='Bearer '+token}let r=await fetch(routeUrl(which,path),{method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(12000)});let v;try{v=await r.json()}catch{throw Error('Сервер временно недоступен')}if(!r.ok){let e=Error(v.error||'Ошибка соединения');e.status=r.status;throw e}return v}
 try{return await run(route)}catch(e){if((body&&path!=='/api/pages/login/start')||(e.status&&e.status<500))throw e;let other=route==='direct'?'yandex':'direct';let result=await run(other);route=other;return result}
}
let loginWindow=null,loginChannel=null;
async function startLogin(provider){
 let verifier=base64url(crypto.getRandomValues(new Uint8Array(32))), nonce=base64url(crypto.getRandomValues(new Uint8Array(32)));
 sessionStorage.setItem(VERIFIER_KEY,verifier);sessionStorage.setItem(PROVIDER_KEY,provider);sessionStorage.setItem('trackPalettePopup',nonce);
 loginWindow=window.open('about:blank','_blank');sessionStorage.removeItem('trackPalettePopup');
 if(!loginWindow){toast('Разрешите открывать новые вкладки для входа и попробуйте снова.');return}
 try{loginWindow.document.title='Вход в Палитру треков';loginWindow.document.body.textContent='Подключаемся к странице входа…'}catch{}
 if(loginChannel)loginChannel.close();
 let handled=false;const receive=async d=>{if(handled||!d||d.type!=='track-palette-login'||d.nonce!==nonce||!/^[A-Za-z0-9_-]{43}$/.test(d.token||''))return;handled=true;sessionStorage.setItem(TOKEN_KEY,d.token);sessionStorage.removeItem(VERIFIER_KEY);sessionStorage.removeItem(PROVIDER_KEY);loginChannel?.close();try{await routeReady;await loadAccount();$('#connectionStatus').textContent='';toast('Вход выполнен')}catch(e){toast(e.message||'Не удалось загрузить профиль')}};
 if('BroadcastChannel' in window){loginChannel=new BroadcastChannel('track-palette-login-'+nonce);loginChannel.onmessage=e=>receive(e.data)}
 const onMessage=e=>{if(e.origin===location.origin&&e.source===loginWindow){receive(e.data);window.removeEventListener('message',onMessage)}};window.addEventListener('message',onMessage);
 try{await routeReady;let challenge=base64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));let v=await api('/api/pages/login/start',{provider,challenge});let u=new URL(v.url);let hosts=provider==='google'?['accounts.google.com']:['oauth.yandex.ru'];if(u.protocol!=='https:'||!hosts.includes(u.hostname))throw Error('Неверный адрес авторизации');loginWindow.location.href=u.href;toast('Завершите вход в открывшейся вкладке')}
 catch(e){try{loginWindow.close()}catch{}loginChannel?.close();window.removeEventListener('message',onMessage);toast(e.message||'Не удалось начать вход')}
}
async function exchangeHandoff(){
 const pending=sessionStorage.getItem('trackPaletteOAuthReturn');sessionStorage.removeItem('trackPaletteOAuthReturn');let code;const verifier=sessionStorage.getItem(VERIFIER_KEY);
 if(pending){let d=JSON.parse(pending);if(d.error)throw Error('Вход отменён или не выполнен');if(!verifier)throw Error('Вход устарел. Попробуйте ещё раз.');let v=await api('/api/pages/login/complete',{provider:sessionStorage.getItem(PROVIDER_KEY),state:d.state,code:d.code,verifier});code=v.ticket}
 else{let h=new URLSearchParams(location.hash.slice(1));code=h.get('handoff');if(!code)return;history.replaceState(null,'',location.pathname+location.search)}
 if(!verifier)throw Error('Вход устарел. Попробуйте ещё раз.');let data=await api('/api/pages/exchange',{code,verifier});if(!data.token)throw Error(data.error||'Не удалось завершить вход');sessionStorage.removeItem(VERIFIER_KEY);sessionStorage.removeItem(PROVIDER_KEY);sessionStorage.setItem(TOKEN_KEY,data.token);
 let nonce=sessionStorage.getItem('trackPalettePopup');if(nonce){sessionStorage.removeItem('trackPalettePopup');let message={type:'track-palette-login',nonce,token:data.token};try{window.opener?.postMessage(message,location.origin)}catch{}if('BroadcastChannel' in window){let channel=new BroadcastChannel('track-palette-login-'+nonce);channel.postMessage(message);setTimeout(()=>channel.close(),1000)}$('#connectionStatus').textContent='Вход выполнен. Эту вкладку можно закрыть.';setTimeout(()=>window.close(),300)}
}

async function refresh() {
  let x = await api("/api/reviews");
  reviews = {};
  for (let r of x.reviews) (reviews[r.track_id] ??= []).push(r);
  render();
}
function activeColumns() {
  let out = [];
  for (let c of cfg.order.filter((x) => labels[x])) {
    if (c === "cover" && cfg.mergeTrack) {
      out.push("trackCombined");
      continue;
    }
    if (c === "track" && cfg.mergeTrack) continue;
    if (c === "user" && !cfg.mergeUser) {
      out.push("avatar", "nickname");
      continue;
    }
    if (c === "album" && !cfg.mergeAlbum) {
      out.push("albumArt", "albumName");
      continue;
    }
    out.push(c);
  }
  return out;
}
function apply() {
  for (let [k, v] of Object.entries({
    "--font": cfg.font,
    "--size": cfg.fontSize + "px",
    "--text": cfg.foreground,
    "--surface": cfg.background,
    "--bg": cfg.pageBackground,
    "--row": cfg.rowHeight + "px",
    "--toolbar-alpha": cfg.alpha / 100,
  }))
    document.documentElement.style.setProperty(k, v);
  for (let x of ["font", "fontSize", "foreground", "background"]) $("#" + x).value = cfg[x];
  $("#alpha").value=cfg.alpha;
  for(let [id,key] of Object.entries({globalFont:'font',globalFontSize:'fontSize',globalForeground:'foreground',globalBackground:'pageBackground',globalSurface:'background'}))$('#'+id).value=cfg[key];
  $('#tableWidth').value=cfg.tableWidth||'';$('#tableHeight').value=cfg.tableHeight||'';
  $('#tableArea').style.width=cfg.tableWidth ? cfg.tableWidth+'px' : '';
  $('#tableWrap').style.height=cfg.tableHeight ? cfg.tableHeight+'px' : '';
  $("#alphaVal").textContent = cfg.alpha + "%";
  $("#toolbar").classList.toggle("texture", cfg.texture);
  for (let x of ["mergeTrack", "mergeUser", "mergeAlbum"])
    $("#" + x).checked = cfg[x];
  $("#rowHeight").value = cfg.rowHeight;
  render();
}
function cover(t, small = false) {
  return `<img class="cover ${small ? "small" : ""}" src="${esc(t.cover || t.fallback)}" data-fallback="${esc(t.fallback)}" alt="Обложка ${esc(t.name)}">`;
}
function avatar(r) {
  return r.avatar_url
    ? `<img class="avatar" src="${esc(r.avatar_url)}" alt="" referrerpolicy="no-referrer">`
    : `<span class="avatar">${esc((r.display_name || "?")[0].toUpperCase())}</span>`;
}
function cell(c, t, r, i) {
  let album = t.album ? esc(t.album) : "Не указан",
    type = t.single ? "Сингл" : t.album ? "Релиз" : "";
  switch (c) {
    case "album":
      return `${t.album ? cover(t, true) : ""}<span class="text album-title">${album}<br><span class="smallnote">${type}</span></span>`;
    case "albumArt":
      return t.album ? cover(t, true) : "—";
    case "albumName":
      return `<span class="text">${album}</span>`;
    case "cover":
      return cover(t);
    case "track":
      return `<span class="text trackname">${esc(t.name)}</span>`;
    case "trackCombined":
      return `${cover(t)}<span class="text trackname">${esc(t.name)}</span>`;
    case "user":
      return r
        ? `<button class="profile-link" data-profile="${esc(r.id)}" aria-label="Профиль ${esc(r.display_name)}">${avatar(r)}</button><button class="profile-link text" data-profile="${esc(r.id)}">${esc(r.display_name)}</button>`
        : '<span class="emptycell">Нет отзывов</span>';
    case "avatar":
      return r
        ? `<button class="profile-link" data-profile="${esc(r.id)}">${avatar(r)}</button>`
        : "—";
    case "nickname":
      return r
        ? `<button class="profile-link" data-profile="${esc(r.id)}">${esc(r.display_name)}</button>`
        : "—";
    case "association":
      return r
        ? `<span class="swatch" style="background:${esc(r.color)}"></span>${r.image_data ? `<img class="association-img" src="${esc(r.image_data)}" alt="Картинка ассоциации">` : ""}<span class="comment" style="${r.font_family ? `font-family:${esc(r.font_family)};font-size:${Number(r.font_size) || 15}px` : ``}">${esc(r.comment || "Без комментария")}</span>`
        : '<span class="emptycell">Ещё нет ассоциаций</span>';
    case "reactions":
      return r
        ? `<button class="react ${r.liked ? "on" : ""}" data-react="like" data-id="${esc(r.id)}" aria-label="Нравится">♥ ${r.likes}</button><button class="react star ${r.favorited ? "on" : ""}" data-react="favorite" data-id="${esc(r.id)}" aria-label="В избранное">★ ${r.favorites}</button>`
        : `<span class="expand">${expanded === i ? "Свернуть" : "Добавить отзыв"} ${expanded === i ? "↑" : "↓"}</span>`;
  }
}
function render() {
  let cols = activeColumns();
  document.documentElement.style.setProperty(
    "--columns",
    cols.map((c) => (cfg.widths[c] || 150) + "px").join(" "),
  );
  document.documentElement.style.setProperty(
    "--table-width",
    cols.reduce((n, c) => n + (cfg.widths[c] || 150), 0) + "px",
  );
  $("#head").innerHTML = cols
    .map((c) => `<div class="hc" data-column="${c}" title="Нажмите для выделения столбца">${labels[c]}<span class="col-resize" data-resize-column="${c}" title="Потяните для изменения ширины"></span></div>`)
    .join("");
  let key = {
    album: "album",
    albumName: "album",
    track: "track",
    trackCombined: "track",
    user: "user",
    nickname: "user",
    association: "association",
  };
  $("#searches").innerHTML = cols
    .map(
      (c) =>
        `<div class="sc">${key[c] ? `<input data-filter="${key[c]}" aria-label="Поиск: ${labels[c]}" placeholder="Поиск" value="${esc(filters[key[c]])}">` : ""}</div>`,
    )
    .join("");
  let shown = tracks
    .map((t, i) => ({ t, i }))
    .filter(({ t, i }) => {
      let rs = reviews[i] || [];
      return (
        (!filters.album ||
          (t.album || "")
            .toLowerCase()
            .includes(filters.album.toLowerCase())) &&
        (!filters.track ||
          t.name.toLowerCase().includes(filters.track.toLowerCase())) &&
        (!filters.user ||
          rs.some((r) =>
            r.display_name.toLowerCase().includes(filters.user.toLowerCase()),
          )) &&
        (!filters.association ||
          rs.some((r) =>
            r.color.toLowerCase().includes(filters.association.toLowerCase()),
          ))
      );
    });
  $("#count").textContent = shown.length + " из " + tracks.length;
  $("#rows").innerHTML =
    shown
      .map(({ t, i }) => {
        let rs = reviews[i] || [];
        let row = (r, j) =>
          `<div class="grid track-row ${expanded === i ? "open" : ""}" ${j === 0 ? `data-row="${i}" role="button" tabindex="0" aria-expanded="${expanded === i}"` : ""}>${cols.map((c) => `<span class="cell" data-cell="${i}:${c}" data-track="${i}" data-col="${c}" tabindex="0">${cell(c, t, r, i)}</span>`).join("")}</div>`;
        return (
          (draft && current === i && !rs.length ? "" : row(rs[0] || null, 0)) +
          (expanded === i
            ? rs
                .slice(1)
                .map((r, j) => row(r, j + 1))
                .join("") +
              (draft && current === i
                ? editRow(cols, t, i)
                : `<div class="reviews"><button class="btn" data-add="${i}">＋ ${rs.some((r) => r.is_mine) ? "Изменить свой отзыв" : "Добавить отзыв"}</button><span class="smallnote"> &nbsp; Отзывов: ${rs.length} · сначала ранние</span></div>`)
            : "")
        );
      })
      .join("") ||
    '<div class="empty-reviews" style="padding:25px">Ничего не найдено.</div>';
  applyCellStyles();
  $("#rows")
    .querySelectorAll("img[data-fallback]")
    .forEach(
      (im) =>
        (im.onerror = () => {
          im.onerror = null;
          im.src = im.dataset.fallback;
        }),
    );
}
function editRow(cols, t, i) {
  return `<div class="grid edit-row" data-editor="${i}">${cols.map((c) => `<span class="cell">${c === "association" ? `<div class="inline-edit"><label>Цвет <input id="inlineColor" type="color" value="${esc(draft.color)}" aria-label="Цвет ассоциации"></label><textarea id="inlineComment" maxlength="1000" placeholder="Что напоминает этот трек?" aria-label="Комментарий">${esc(draft.comment)}</textarea><span class="hint">Шрифт и размер задаются сверху.</span><label class="hint">Картинка ассоциации <input id="inlineImage" type="file" accept="image/png,image/jpeg,image/webp"></label>${draft.image ? '<span class="hint">Картинка добавлена <button class="profile-link" data-remove-image>Удалить</button></span>' : ""}</div>` : c === "reactions" ? `<div class="edit-actions"><button class="btn primary" data-save-review>Сохранить</button><button class="btn" data-cancel-review>Отмена</button></div>` : cell(c, t, me, i)}</span>`).join("")}</div>`;
}
function startEdit(i) {
  if (!me) {
    toast("Для отзыва сначала войдите через Google или Яндекс");
    return;
  }
  current = i;
  expanded = i;
  let mine = (reviews[i] || []).find((r) => r.is_mine);
  draft = {
    color: mine?.color || "#b99afa",
    comment: mine?.comment || "",
    image: mine?.image_data || "",
  };
  render();
  $("#inlineComment")?.focus();
}
$("#rows").addEventListener("input", (e) => {
  if (!draft) return;
  if (e.target.id === "inlineColor") draft.color = e.target.value;
  if (e.target.id === "inlineComment") draft.comment = e.target.value;
});
$("#rows").addEventListener("change", async (e) => {
  if (e.target.id !== "inlineImage" || !draft) return;
  try {
    let f = e.target.files[0];
    if (!f) return;
    if (
      f.size > 100 * 1024 ||
      !["image/png", "image/jpeg", "image/webp"].includes(f.type)
    )
      throw Error("Выберите PNG, JPEG или WebP до 100 КБ");
    draft.image = await readFile(f);
    render();
  } catch (err) {
    toast(err.message);
  }
});
function readFile(f) {
  return new Promise((resolve, reject) => {
    let r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(Error("Не удалось прочитать изображение"));
    r.readAsDataURL(f);
  });
}
$("#searches").addEventListener("input", (e) => {
  let key = e.target.dataset.filter;
  if (!key) return;
  let pos = e.target.selectionStart;
  filters[key] = e.target.value;
  render();
  let n = $(`[data-filter="${key}"]`);
  n?.focus();
  n?.setSelectionRange(pos, pos);
});
$("#rows").addEventListener("click", async (e) => {
  let el = e.target;
  if (el.closest("[data-profile]")) {
    let id = el.closest("[data-profile]").dataset.profile,
      r = Object.values(reviews)
        .flat()
        .find((x) => x.id === id);
    if (r) {
      $("#profileContent").innerHTML =
        `<div class="profile-card">${avatar(r)}<strong>${esc(r.display_name)}</strong></div><p class="profile-bio">${esc(r.description || "Описание не добавлено.")}</p>`;
      $("#viewProfile").showModal();
    }
    return;
  }
  if (el.closest("[data-remove-image]")) {
    draft.image = "";
    render();
    return;
  }
  if (el.closest("[data-cancel-review]")) {
    draft = null;
    current = null;
    render();
    return;
  }
  if (el.closest("[data-save-review]")) {
    let button = el.closest("[data-save-review]");
    button.disabled = true;
    try {
      await api("/api/reviews", {
        track: current,
        color: draft.color,
        comment: draft.comment,
        image: draft.image,
        font: cfg.font,
        fontSize: Math.max(12, Math.min(22, Number(cfg.fontSize) || 15)),
      });
      draft = null;
      current = null;
      await refresh();
      toast("Отзыв сохранён");
    } catch (err) {
      button.disabled = false;
      toast(err.message);
    }
    return;
  }
  let react = el.closest("[data-react]");
  if (react) {
    try {
      await api("/api/reaction", {
        review: react.dataset.id,
        kind: react.dataset.react,
      });
      await refresh();
    } catch (err) {
      toast(err.message);
    }
    return;
  }
  let add = el.closest("[data-add]");
  if (add) {
    startEdit(+add.dataset.add);
    return;
  }
  let row = el.closest("[data-row]");
  if (row && el.closest("[data-col=reactions]")) {
    let n = +row.dataset.row;
    if (draft && current !== n) {
      toast("Сначала сохраните отзыв или отмените редактирование");
      return;
    }
    expanded = expanded === n ? null : n;
    render();
  }
});
$("#rows").addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-row]")) {
    e.preventDefault();
    e.target.click();
  }
});
async function avatarFile(f) {
  if (
    f.size > 5 * 1024 * 1024 ||
    !["image/png", "image/jpeg", "image/webp"].includes(f.type)
  )
    throw Error("Выберите PNG, JPEG или WebP до 5 МБ");
  let src = await readFile(f),
    im = new Image();
  im.src = src;
  await im.decode();
  let size = 256,
    canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  let c = canvas.getContext("2d");
  let scale = Math.max(size / im.width, size / im.height),
    w = im.width * scale,
    h = im.height * scale;
  c.fillStyle = "#222";
  c.fillRect(0, 0, size, size);
  c.drawImage(im, (size - w) / 2, (size - h) / 2, w, h);
  return canvas.toDataURL("image/jpeg", 0.78);
}
$("#profileButton").onclick = () => {
  if (!me) return;
  $("#profileName").value = me.custom_name || "";
  $("#profileName").placeholder = me.provider_name || "Имя аккаунта";
  $("#profileDescription").value = me.description || "";
  $("#profileAvatar").value = "";
  $("#profileResetAvatar").checked = false;
  $("#profileDialog").showModal();
};
$("#profileForm").onsubmit = async (e) => {
  e.preventDefault();
  try {
    let f = $("#profileAvatar").files[0];
    let pic = $("#profileResetAvatar").checked
      ? null
      : f
        ? await avatarFile(f)
        : me.custom_avatar || null;
    await api("/api/profile", {
      name: $("#profileName").value,
      description: $("#profileDescription").value,
      avatar: pic,
    });
    me = (await api("/api/me")).user;
    $("#login").textContent = "Выйти · " + me.display_name;
    $("#profileDialog").close();
    await refresh();
    toast("Профиль сохранён");
  } catch (err) {
    toast(err.message);
  }
};
function configList() {
  $("#configList").innerHTML = cfg.order
    .map(
      (c, i) =>
        `<div class="config-row"><strong>${labels[c]}</strong><span class="smallnote">${cfg.widths[c] || 150} px</span><button class="iconbtn" data-move="${i}" data-dir="-1" ${i === 0 ? "disabled" : ""} aria-label="Вверх">↑</button><button class="iconbtn" data-move="${i}" data-dir="1" ${i === cfg.order.length - 1 ? "disabled" : ""} aria-label="Вниз">↓</button></div>`,
    )
    .join("");
}
$("#configList").addEventListener("click", (e) => {
  let b = e.target.closest("[data-move]");
  if (!b) return;
  let i = +b.dataset.move,
    j = i + +b.dataset.dir;
  [cfg.order[i], cfg.order[j]] = [cfg.order[j], cfg.order[i]];
  configList();
  render();
});
$("#configList").addEventListener("input", (e) => {
  let k = e.target.dataset.width;
  if (k) {
    cfg.widths[k] = +e.target.value;
    e.target.nextElementSibling.textContent = e.target.value;
    render();
  }
});
for (let key of ["mergeTrack", "mergeUser", "mergeAlbum"])
  $("#" + key).onchange = (e) => {
    cfg[key] = e.target.checked;
    render();
  };
$("#rowHeight").oninput = (e) => {
  cfg.rowHeight = +e.target.value;
  apply();
};
// Formatting is local to this browser, not a change to another person's review.
function saveLocal(){localStorage.setItem('paletteConfig',JSON.stringify(cfg))}
function applyCellStyles(){document.querySelectorAll('[data-cell]').forEach(el=>{let style=cfg.cellStyles[el.dataset.cell]||{};el.classList.toggle('is-selected',selection.has(el.dataset.cell));el.style.fontFamily=style.font||'';el.style.fontSize=style.fontSize?style.fontSize+'px':'';el.style.color=style.foreground||'';el.style.backgroundColor=style.background||'';el.toggleAttribute('data-format-font',!!(style.font||style.fontSize));el.toggleAttribute('data-format-color',!!style.foreground)})}
function chooseRange(a,b){let cols=activeColumns(),c1=cols.indexOf(a.col),c2=cols.indexOf(b.col);if(c1<0||c2<0)return;selection.clear();for(let i=Math.min(a.track,b.track);i<=Math.max(a.track,b.track);i++)for(let c=Math.min(c1,c2);c<=Math.max(c1,c2);c++)selection.add(i+':'+cols[c]);applyCellStyles()}
function pos(el){return {track:+el.dataset.track,col:el.dataset.col}}
$('#rows').addEventListener('pointerdown',e=>{let cell=e.target.closest('[data-cell]');if(!cell||e.target.closest('button,input,textarea,select')||e.target.closest('.expand'))return;let point=pos(cell);if(rangeMode&&anchorCell){chooseRange(anchorCell,point);anchorCell=null;rangeMode=false;$('#rangeMode').setAttribute('aria-pressed','false');return}anchorCell=point;selection=new Set([cell.dataset.cell]);applyCellStyles();if(e.pointerType==='mouse'){selecting=point;e.preventDefault()}});
document.addEventListener('pointermove',e=>{if(!selecting)return;let cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]');if(cell)chooseRange(selecting,pos(cell))});document.addEventListener('pointerup',()=>selecting=null);
$('#rows').addEventListener('keydown',e=>{let el=e.target.closest('[data-cell]');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();anchorCell=pos(el);selection=new Set([el.dataset.cell]);applyCellStyles()}});
$('#head').addEventListener('click',e=>{if(e.target.closest('[data-resize-column]'))return;let col=e.target.closest('[data-column]')?.dataset.column;if(!col)return;selection=new Set(tracks.map((_,i)=>i+':'+col));anchorCell=null;applyCellStyles()});
$('#selectRow').onclick=()=>{if(!anchorCell){toast('Сначала нажмите ячейку нужного трека');return}selection=new Set(activeColumns().map(c=>anchorCell.track+':'+c));applyCellStyles()};
$('#rangeMode').onclick=()=>{rangeMode=!rangeMode;anchorCell=null;$('#rangeMode').setAttribute('aria-pressed',String(rangeMode));toast(rangeMode?'Нажмите первую и последнюю ячейки диапазона':'Режим диапазона выключен')};
for(let key of ['font','fontSize','foreground','background'])$('#'+key).oninput=e=>{if(!selection.size){toast('Сначала выделите ячейку или столбец');return}let v=key==='fontSize'?Math.max(12,Math.min(22,+e.target.value||15)):e.target.value;for(let id of selection){cfg.cellStyles[id]||={};cfg.cellStyles[id][key]=v}saveLocal();applyCellStyles()};
$('#alpha').oninput=e=>{cfg.alpha=+e.target.value;apply()};$('#texture').onclick=()=>{cfg.texture=!cfg.texture;apply()};
for(let [id,key] of Object.entries({globalFont:'font',globalFontSize:'fontSize',globalForeground:'foreground',globalBackground:'pageBackground',globalSurface:'background'}))$('#'+id).oninput=e=>{cfg[key]=key==='fontSize'?Math.max(12,Math.min(22,+e.target.value||15)):e.target.value;apply()};
$('#config').onclick=()=>{configList();$('#configPanel').hidden=!$('#configPanel').hidden};$('#closeConfig').onclick=()=>$('#configPanel').hidden=true;
function scaleColumns(ratio,original){for(let c of activeColumns())cfg.widths[c]=Math.max(50,Math.min(700,Math.round((original[c]||150)*ratio)))}
for(let [id,key,min] of [['tableWidth','tableWidth',280],['tableHeight','tableHeight',200]])$('#'+id).onchange=e=>{let previous=$('#tableArea').getBoundingClientRect().width;cfg[key]=e.target.value?Math.max(min,Math.min(3000,+e.target.value||min)):0;if(key==='tableWidth'&&cfg[key])scaleColumns(cfg[key]/previous,{...cfg.widths});apply();saveLocal()};
$('#resetDimensions').onclick=()=>{cfg.tableWidth=0;cfg.tableHeight=0;apply();saveLocal()};
let sizing=null;$('#tableResize').addEventListener('pointerdown',e=>{e.preventDefault();let area=$('#tableArea').getBoundingClientRect(),table=$('#tableWrap').getBoundingClientRect();sizing={kind:'table',x:e.clientX,y:e.clientY,w:area.width,h:table.height,widths:{...cfg.widths}};e.target.setPointerCapture(e.pointerId)});
$('#head').addEventListener('pointerdown',e=>{let el=e.target.closest('[data-resize-column]');if(!el)return;e.preventDefault();e.stopPropagation();let col=el.dataset.resizeColumn;sizing={kind:'column',col,x:e.clientX,w:cfg.widths[col]||150};el.setPointerCapture(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!sizing)return;if(sizing.kind==='table'){cfg.tableWidth=Math.max(280,Math.min(3000,Math.round(sizing.w+e.clientX-sizing.x)));cfg.tableHeight=Math.max(200,Math.min(3000,Math.round(sizing.h+e.clientY-sizing.y)));scaleColumns(cfg.tableWidth/sizing.w,sizing.widths);let cols=activeColumns();document.documentElement.style.setProperty('--columns',cols.map(c=>(cfg.widths[c]||150)+'px').join(' '));document.documentElement.style.setProperty('--table-width',cols.reduce((n,c)=>n+(cfg.widths[c]||150),0)+'px');$('#tableArea').style.width=cfg.tableWidth+'px';$('#tableWrap').style.height=cfg.tableHeight+'px';$('#tableWidth').value=cfg.tableWidth;$('#tableHeight').value=cfg.tableHeight}else{cfg.widths[sizing.col]=Math.max(50,Math.min(700,Math.round(sizing.w+e.clientX-sizing.x)));let cols=activeColumns();document.documentElement.style.setProperty('--columns',cols.map(c=>(cfg.widths[c]||150)+'px').join(' '));document.documentElement.style.setProperty('--table-width',cols.reduce((n,c)=>n+(cfg.widths[c]||150),0)+'px')}});
document.addEventListener('pointerup',()=>{if(sizing){sizing=null;saveLocal()}});document.addEventListener('pointercancel',()=>{if(sizing){sizing=null;saveLocal()}});

document
  .querySelectorAll(".close")
  .forEach((x) => (x.onclick = () => x.closest("dialog").close()));
$("#reset").onclick = () => {
  cfg = structuredClone(defaults);
  selection.clear();
  placeToolbar();
  apply();
  toast("Настройки восстановлены. Нажмите «Сохранить».");
};
$("#save").onclick = () => {
  if (cfg.toolbarFloating)
    cfg.toolbarWidth = Math.round($("#toolbar").getBoundingClientRect().width);
  else
    cfg.toolbarDockWidth = Math.round(
      $("#toolbar").getBoundingClientRect().width,
    );
  localStorage.setItem("paletteConfig", JSON.stringify(cfg));
  toast("Конфигурация сохранена на этом устройстве");
};
$("#download").onclick = () => {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" }),
  );
  a.download = "palette-config.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("#loginYandex").onclick = () => startLogin("yandex");
$("#login").onclick = async () => {
  if (me) {
    try {
      await api("/api/logout", {});
      sessionStorage.removeItem(TOKEN_KEY);
      location.reload();
    } catch (e) {
      toast(e.message);
    }
  } else startLogin("google");
};
const toolbar = $("#toolbar"),
  dockToggle = $("#dockToggle");
let dragStart = null;
function placeToolbar() {
  let floating = !!cfg.toolbarFloating;
  toolbar.classList.toggle("floating", floating);
  dockToggle.textContent = floating ? "Закрепить ↓" : "Открепить ↗";
  dockToggle.title = floating
    ? "Закрепить панель сверху"
    : "Открепить и перемещать панель";
  dockToggle.setAttribute("aria-pressed", String(floating));
  toolbar.style.transform = "";
  if (floating) {
    let w = Math.min(
      Math.max(
        260,
        Number(cfg.toolbarWidth) || toolbar.getBoundingClientRect().width,
      ),
      window.innerWidth - 16,
    );
    let x = Math.min(
      Math.max(0, Number(cfg.toolbarLeft) || 0),
      Math.max(0, window.innerWidth - w),
    );
    let y = Math.min(
      Math.max(0, Number(cfg.toolbarTop) || 0),
      Math.max(0, window.innerHeight - 50),
    );
    toolbar.style.width = w + "px";
    toolbar.style.left = x + "px";
    toolbar.style.top = y + "px";
  } else {
    toolbar.style.left = "";
    toolbar.style.top = "";
    toolbar.style.width = cfg.toolbarDockWidth
      ? cfg.toolbarDockWidth + "px"
      : "100%";
  }
}
dockToggle.onclick = () => {
  if (!cfg.toolbarFloating) {
    let r = toolbar.getBoundingClientRect();
    cfg.toolbarWidth = r.width;
    cfg.toolbarLeft = Math.max(0, r.left);
    cfg.toolbarTop = Math.max(8, Math.min(r.top, window.innerHeight - 100));
    cfg.toolbarFloating = true;
  } else {
    cfg.toolbarFloating = false;
  }
  placeToolbar();
};
$("#drag").addEventListener("pointerdown", (e) => {
  if (!cfg.toolbarFloating) return;
  let r = toolbar.getBoundingClientRect();
  dragStart = { dx: e.clientX - r.left, dy: e.clientY - r.top };
  e.target.setPointerCapture(e.pointerId);
});
$("#drag").addEventListener("pointermove", (e) => {
  if (!dragStart) return;
  cfg.toolbarLeft = Math.max(
    0,
    Math.min(e.clientX - dragStart.dx, window.innerWidth - toolbar.offsetWidth),
  );
  cfg.toolbarTop = Math.max(
    0,
    Math.min(e.clientY - dragStart.dy, window.innerHeight - 50),
  );
  toolbar.style.left = cfg.toolbarLeft + "px";
  toolbar.style.top = cfg.toolbarTop + "px";
});
$("#drag").addEventListener("pointerup", () => (dragStart = null));
$("#drag").addEventListener("pointercancel", () => (dragStart = null));
window.addEventListener("resize", () => {
  if (cfg.toolbarFloating) placeToolbar();
});
placeToolbar();
apply();
const routeReady=selectRoute();
async function loadAccount(){me=(await api('/api/me')).user;$('#login').textContent=me?'Выйти · '+me.display_name:'Войти через Google';$('#loginYandex').hidden=!!me;$('#profileButton').hidden=!me;await refresh()}
(async()=>{try{await routeReady;if(sessionStorage.getItem('trackPalettePopup')){await exchangeHandoff();return}await exchangeHandoff();await loadAccount();$('#connectionStatus').textContent=''}catch(e){$('#connectionStatus').textContent='Нет соединения';toast(e.message||'Не удалось подключиться к базе')}})();
